#!/usr/bin/env python3
"""
Company List Collector
Collects list of bankrupt U.S. companies from various sources
"""

import requests
from bs4 import BeautifulSoup
import pandas as pd
import json
from typing import List, Dict

class CompanyListCollector:
    """Collects bankrupt company data from multiple sources"""
    
    def __init__(self):
        self.companies = []
        
    def scrape_wikipedia_bankruptcies(self) -> List[Dict]:
        """Scrape Wikipedia's list of largest bankruptcies"""
        url = "https://en.wikipedia.org/wiki/List_of_largest_bankruptcies_in_the_United_States"
        
        try:
            response = requests.get(url)
            soup = BeautifulSoup(response.content, 'html.parser')
            
            # Find the main table with bankruptcy data
            tables = soup.find_all('table', class_='wikitable')
            companies = []
            
            for table in tables:
                rows = table.find_all('tr')[1:]  # Skip header
                for row in rows:
                    cells = row.find_all(['td', 'th'])
                    if len(cells) >= 4:
                        company_data = {
                            'name': cells[0].get_text().strip(),
                            'bankruptcy_year': self._extract_year(cells[1].get_text()),
                            'assets': self._extract_assets(cells[2].get_text()),
                            'industry': cells[3].get_text().strip() if len(cells) > 3 else 'Unknown'
                        }
                        companies.append(company_data)
            
            return companies
            
        except Exception as e:
            print(f"Error scraping Wikipedia: {e}")
            return []
    
    def _extract_year(self, text: str) -> int:
        """Extract year from text"""
        import re
        year_match = re.search(r'(19|20)\d{2}', text)
        return int(year_match.group()) if year_match else None
    
    def _extract_assets(self, text: str) -> float:
        """Extract asset value from text"""
        import re
        # Remove currency symbols and extract numbers
        clean_text = re.sub(r'[^0-9.]', '', text)
        try:
            return float(clean_text)
        except:
            return None
    
    def add_manual_companies(self) -> List[Dict]:
        """Add manually curated list of notable bankruptcies"""
        manual_companies = [
            {'name': 'Lehman Brothers', 'bankruptcy_year': 2008, 'industry': 'Investment Banking'},
            {'name': 'Enron', 'bankruptcy_year': 2001, 'industry': 'Energy'},
            {'name': 'WorldCom', 'bankruptcy_year': 2002, 'industry': 'Telecommunications'},
            {'name': 'General Motors', 'bankruptcy_year': 2009, 'industry': 'Automotive'},
            {'name': 'Chrysler', 'bankruptcy_year': 2009, 'industry': 'Automotive'},
            {'name': 'Washington Mutual', 'bankruptcy_year': 2008, 'industry': 'Banking'},
            {'name': 'Blockbuster', 'bankruptcy_year': 2010, 'industry': 'Entertainment'},
            {'name': 'Toys R Us', 'bankruptcy_year': 2017, 'industry': 'Retail'},
            {'name': 'Sears', 'bankruptcy_year': 2018, 'industry': 'Retail'},
            {'name': 'RadioShack', 'bankruptcy_year': 2015, 'industry': 'Electronics Retail'}
        ]
        return manual_companies
    
    def collect_all_companies(self) -> pd.DataFrame:
        """Collect companies from all sources"""
        print("Collecting bankrupt companies from Wikipedia...")
        wikipedia_companies = self.scrape_wikipedia_bankruptcies()
        
        print("Adding manually curated companies...")
        manual_companies = self.add_manual_companies()
        
        # Combine all sources
        all_companies = wikipedia_companies + manual_companies
        
        # Convert to DataFrame and remove duplicates
        df = pd.DataFrame(all_companies)
        df = df.drop_duplicates(subset=['name'], keep='first')
        
        # Filter for companies with valid bankruptcy years
        df = df[df['bankruptcy_year'].notna()]
        df = df[df['bankruptcy_year'] >= 1990]  # Focus on recent bankruptcies
        
        print(f"Collected {len(df)} companies")
        return df
    
    def save_company_list(self, df: pd.DataFrame, filepath: str):
        """Save company list to file"""
        df.to_csv(filepath, index=False)
        print(f"Company list saved to {filepath}")

if __name__ == '__main__':
    collector = CompanyListCollector()
    companies_df = collector.collect_all_companies()
    collector.save_company_list(companies_df, '../data/bankrupt_companies.csv')

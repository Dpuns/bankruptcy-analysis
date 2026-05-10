#!/usr/bin/env python3
"""
Data Collection Module for Bankruptcy Analysis
Automated data collection from authoritative sources
"""

import requests
import pandas as pd
import yfinance as yf
from bs4 import BeautifulSoup
import time
import json
# from selenium import webdriver  # Commented out for now
# from selenium.webdriver.common.by import By
# from selenium.webdriver.chrome.options import Options
# from webdriver_manager.chrome import ChromeDriverManager
import warnings
warnings.filterwarnings('ignore')

class BankruptcyDataCollector:
    def __init__(self):
        self.session = requests.Session()
        self.session.headers.update({
            'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36'
        })
        
    def search_sec_edgar(self, company_name, form_types=['8-K', '10-K', '10-Q']):
        """Search SEC EDGAR for bankruptcy-related filings"""
        edgar_url = 'https://www.sec.gov/edgar/search/'
        
        # Search parameters for bankruptcy-related filings
        search_params = {
            'q': f'{company_name} bankruptcy',
            'dateRange': 'all',
            'category': 'form',
            'forms': form_types
        }
        
        try:
            response = self.session.get(edgar_url, params=search_params)
            if response.status_code == 200:
                soup = BeautifulSoup(response.content, 'html.parser')
                # Parse EDGAR search results
                filings = []
                # This would need to be implemented based on EDGAR's actual HTML structure
                return filings
        except Exception as e:
            print(f'Error searching EDGAR for {company_name}: {e}')
            return []
    
    def get_yahoo_finance_data(self, ticker, period='10y'):
        """Get comprehensive financial data from Yahoo Finance"""
        try:
            stock = yf.Ticker(ticker)
            
            # Get all available data
            info = stock.info
            history = stock.history(period=period)
            financials = stock.financials
            balance_sheet = stock.balance_sheet
            cash_flow = stock.cashflow
            
            return {
                'info': info,
                'history': history,
                'financials': financials,
                'balance_sheet': balance_sheet,
                'cash_flow': cash_flow
            }
        except Exception as e:
            print(f'Error fetching Yahoo Finance data for {ticker}: {e}')
            return None
    
    def search_authoritative_sources(self, company_name):
        """Search authoritative sources for bankruptcy information"""
        sources = {
            'bloomberg': f'https://www.bloomberg.com/search?query={company_name}+bankruptcy',
            'reuters': f'https://www.reuters.com/search/news?blob={company_name}+bankruptcy',
            'ft': f'https://www.ft.com/search?q={company_name}+bankruptcy',
            'wsj': f'https://www.wsj.com/search?query={company_name}+bankruptcy'
        }
        
        results = {}
        for source, url in sources.items():
            try:
                response = self.session.get(url, timeout=10)
                if response.status_code == 200:
                    soup = BeautifulSoup(response.content, 'html.parser')
                    # Extract relevant information
                    results[source] = {
                        'url': url,
                        'status': 'success',
                        'content_length': len(response.content)
                    }
                else:
                    results[source] = {'url': url, 'status': 'failed', 'code': response.status_code}
            except Exception as e:
                results[source] = {'url': url, 'status': 'error', 'error': str(e)}
                
        return results
    
    def get_fred_data(self, series_id, start_date='2000-01-01', end_date='2023-12-31'):
        """Get macroeconomic data from FRED (Federal Reserve Economic Data)"""
        # Note: This requires a FRED API key
        fred_url = f'https://api.stlouisfed.org/fred/series/observations'
        
        params = {
            'series_id': series_id,
            'api_key': 'YOUR_FRED_API_KEY',  # Replace with actual API key
            'file_type': 'json',
            'observation_start': start_date,
            'observation_end': end_date
        }
        
        try:
            response = self.session.get(fred_url, params=params)
            if response.status_code == 200:
                data = response.json()
                return pd.DataFrame(data['observations'])
        except Exception as e:
            print(f'Error fetching FRED data for {series_id}: {e}')
            
        return None
    
    def automated_google_search(self, query, num_results=10):
        """Perform automated Google search with filters for authoritative sources"""
        # Filter to authoritative sources only
        authoritative_domains = [
            'sec.gov', 'bloomberg.com', 'reuters.com', 'ft.com', 'wsj.com',
            'federalreserve.gov', 'imf.org', 'worldbank.org', 'oecd.org'
        ]
        
        domain_filter = ' OR '.join([f'site:{domain}' for domain in authoritative_domains])
        filtered_query = f'{query} ({domain_filter})'
        
        # Use selenium for Google search
        chrome_options = Options()
        chrome_options.add_argument('--headless')
        chrome_options.add_argument('--no-sandbox')
        chrome_options.add_argument('--disable-dev-shm-usage')
        
        try:
            driver = webdriver.Chrome(ChromeDriverManager().install(), options=chrome_options)
            driver.get(f'https://www.google.com/search?q={filtered_query}')
            
            # Extract search results
            results = []
            search_results = driver.find_elements(By.CSS_SELECTOR, 'div.g')
            
            for result in search_results[:num_results]:
                try:
                    title_element = result.find_element(By.CSS_SELECTOR, 'h3')
                    link_element = result.find_element(By.CSS_SELECTOR, 'a')
                    
                    results.append({
                        'title': title_element.text,
                        'url': link_element.get_attribute('href'),
                        'query': query
                    })
                except:
                    continue
                    
            driver.quit()
            return results
            
        except Exception as e:
            print(f'Error in automated Google search: {e}')
            return []
    
    def collect_company_data(self, company_list):
        """Collect comprehensive data for a list of companies"""
        collected_data = {}
        
        for company in company_list:
            company_name = company.get('name', '')
            ticker = company.get('ticker', '')
            
            print(f'Collecting data for {company_name}...')
            
            company_data = {
                'name': company_name,
                'ticker': ticker,
                'financial_data': None,
                'news_sources': {},
                'sec_filings': [],
                'search_results': []
            }
            
            # Get financial data
            if ticker:
                company_data['financial_data'] = self.get_yahoo_finance_data(ticker)
            
            # Search authoritative sources
            company_data['news_sources'] = self.search_authoritative_sources(company_name)
            
            # Automated Google search
            search_queries = [
                f'{company_name} bankruptcy causes',
                f'{company_name} financial statements',
                f'{company_name} annual report'
            ]
            
            for query in search_queries:
                results = self.automated_google_search(query)
                company_data['search_results'].extend(results)
                time.sleep(2)  # Rate limiting
            
            collected_data[company_name] = company_data
            
        return collected_data
    
    def save_collected_data(self, data, filename='collected_bankruptcy_data.json'):
        """Save collected data to JSON file"""
        try:
            # Convert pandas DataFrames to dictionaries for JSON serialization
            serializable_data = {}
            for company, company_data in data.items():
                serializable_company_data = {}
                for key, value in company_data.items():
                    if isinstance(value, pd.DataFrame):
                        serializable_company_data[key] = value.to_dict()
                    else:
                        serializable_company_data[key] = value
                serializable_data[company] = serializable_company_data
            
            with open(filename, 'w') as f:
                json.dump(serializable_data, f, indent=2, default=str)
                
            print(f'Data saved to {filename}')
            return True
        except Exception as e:
            print(f'Error saving data: {e}')
            return False

def main():
    """Main data collection function"""
    collector = BankruptcyDataCollector()
    
    # Sample list of bankrupt companies
    sample_companies = [
        {'name': 'Enron Corporation', 'ticker': 'ENRNQ'},
        {'name': 'WorldCom', 'ticker': 'WCOM'},
        {'name': 'Lehman Brothers', 'ticker': 'LEHM'},
        {'name': 'Washington Mutual', 'ticker': 'WAMUQ'},
        {'name': 'General Motors', 'ticker': 'GM'}
    ]
    
    print('Starting data collection...')
    collected_data = collector.collect_company_data(sample_companies)
    
    # Save the collected data
    collector.save_collected_data(collected_data)
    
    print('Data collection complete!')

if __name__ == '__main__':
    main()
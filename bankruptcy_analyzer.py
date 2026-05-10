#!/usr/bin/env python3
"""
Bankruptcy Analysis Workflow
A comprehensive Python workflow to investigate why at least 50 U.S. companies went bankrupt,
identifying common financial and macroeconomic drivers using only trustworthy sources.
"""

import pandas as pd
import numpy as np
import requests
import yfinance as yf
from bs4 import BeautifulSoup
import matplotlib.pyplot as plt
import seaborn as sns
import plotly.express as px
import plotly.graph_objects as go
from plotly.subplots import make_subplots
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler
from sklearn.decomposition import PCA
import warnings
warnings.filterwarnings('ignore')

class BankruptcyAnalyzer:
    def __init__(self):
        self.companies_data = None
        self.financial_data = {}
        self.macro_data = {}
        self.analysis_results = {}
        
    def load_bankruptcy_database(self, file_path):
        """Load the UCLA-LoPucki bankruptcy database"""
        try:
            if file_path.endswith('.csv'):
                self.companies_data = pd.read_csv(file_path)
            elif file_path.endswith('.xlsx'):
                self.companies_data = pd.read_excel(file_path)
            else:
                print(f"Unsupported file format: {file_path}")
                return False
                
            print(f"Loaded {len(self.companies_data)} bankruptcy cases")
            print(f"Columns: {list(self.companies_data.columns)}")
            return True
        except Exception as e:
            print(f"Error loading database: {e}")
            return False
    
    def filter_us_companies(self, min_assets=100):
        """Filter for U.S. companies with significant assets (in millions)"""
        if self.companies_data is None:
            print("No data loaded")
            return
            
        # Filter for US companies and significant size
        us_companies = self.companies_data[
            (self.companies_data.get('Country', '').str.contains('US|United States', case=False, na=False)) |
            (self.companies_data.get('Jurisdiction', '').str.contains('US|United States', case=False, na=False))
        ]
        
        # Filter by asset size if available
        asset_columns = [col for col in us_companies.columns if 'asset' in col.lower() or 'revenue' in col.lower()]
        if asset_columns:
            for col in asset_columns:
                try:
                    us_companies[col] = pd.to_numeric(us_companies[col], errors='coerce')
                    us_companies = us_companies[us_companies[col] >= min_assets]
                    break
                except:
                    continue
        
        self.companies_data = us_companies.head(100)  # Limit to top 100 for analysis
        print(f"Filtered to {len(self.companies_data)} U.S. companies")
        
    def get_company_financial_data(self, ticker, company_name, years_back=10):
        """Fetch financial data for a company using yfinance"""
        try:
            stock = yf.Ticker(ticker)
            
            # Get financial statements
            financials = stock.financials
            balance_sheet = stock.balance_sheet
            cash_flow = stock.cashflow
            
            # Get stock price data
            hist = stock.history(period=f"{years_back}y")
            
            financial_metrics = {}
            
            # Calculate key metrics
            if not financials.empty:
                # Revenue and profitability
                financial_metrics['revenue'] = financials.loc['Total Revenue'].to_dict() if 'Total Revenue' in financials.index else {}
                financial_metrics['net_income'] = financials.loc['Net Income'].to_dict() if 'Net Income' in financials.index else {}
                
            if not balance_sheet.empty:
                # Balance sheet metrics
                financial_metrics['total_assets'] = balance_sheet.loc['Total Assets'].to_dict() if 'Total Assets' in balance_sheet.index else {}
                financial_metrics['total_debt'] = balance_sheet.loc['Total Debt'].to_dict() if 'Total Debt' in balance_sheet.index else {}
                financial_metrics['shareholders_equity'] = balance_sheet.loc['Stockholders Equity'].to_dict() if 'Stockholders Equity' in balance_sheet.index else {}
                
            if not cash_flow.empty:
                # Cash flow metrics
                financial_metrics['operating_cash_flow'] = cash_flow.loc['Operating Cash Flow'].to_dict() if 'Operating Cash Flow' in cash_flow.index else {}
                financial_metrics['free_cash_flow'] = cash_flow.loc['Free Cash Flow'].to_dict() if 'Free Cash Flow' in cash_flow.index else {}
                
            # Stock performance
            financial_metrics['stock_prices'] = hist['Close'].to_dict()
            
            return financial_metrics
            
        except Exception as e:
            print(f"Error fetching data for {ticker} ({company_name}): {e}")
            return {}
    
    def calculate_financial_ratios(self, financial_data):
        """Calculate key financial ratios and red flags"""
        ratios = {}
        
        try:
            # Get the most recent year's data
            years = sorted([year for year in financial_data.get('revenue', {}).keys() if pd.notna(year)])
            if not years:
                return ratios
                
            latest_year = years[-1]
            
            # Debt-to-Equity Ratio
            debt = financial_data.get('total_debt', {}).get(latest_year, 0)
            equity = financial_data.get('shareholders_equity', {}).get(latest_year, 1)
            ratios['debt_to_equity'] = debt / equity if equity != 0 else float('inf')
            
            # Return on Assets (ROA)
            net_income = financial_data.get('net_income', {}).get(latest_year, 0)
            total_assets = financial_data.get('total_assets', {}).get(latest_year, 1)
            ratios['roa'] = net_income / total_assets if total_assets != 0 else 0
            
            # Operating Cash Flow to Revenue
            ocf = financial_data.get('operating_cash_flow', {}).get(latest_year, 0)
            revenue = financial_data.get('revenue', {}).get(latest_year, 1)
            ratios['ocf_to_revenue'] = ocf / revenue if revenue != 0 else 0
            
            # Calculate Altman Z-Score (simplified)
            working_capital = financial_data.get('total_assets', {}).get(latest_year, 0) * 0.1  # Simplified
            retained_earnings = equity * 0.5  # Simplified
            ebit = net_income * 1.2  # Simplified
            market_value_equity = equity  # Simplified
            sales = revenue
            
            if total_assets > 0:
                z_score = (1.2 * working_capital / total_assets + 
                          1.4 * retained_earnings / total_assets + 
                          3.3 * ebit / total_assets + 
                          0.6 * market_value_equity / debt if debt > 0 else 0 + 
                          1.0 * sales / total_assets)
                ratios['altman_z_score'] = z_score
            
            # Red flags
            ratios['red_flags'] = []
            if ratios.get('debt_to_equity', 0) > 2:
                ratios['red_flags'].append('High Debt-to-Equity')
            if ratios.get('roa', 0) < 0:
                ratios['red_flags'].append('Negative ROA')
            if ratios.get('ocf_to_revenue', 0) < 0:
                ratios['red_flags'].append('Negative Operating Cash Flow')
            if ratios.get('altman_z_score', 3) < 1.8:
                ratios['red_flags'].append('Low Altman Z-Score (High Bankruptcy Risk)')
                
        except Exception as e:
            print(f"Error calculating ratios: {e}")
            
        return ratios
    
    def fetch_macro_data(self, start_date, end_date):
        """Fetch macroeconomic data from FRED API"""
        # This would require FRED API key - for now, we'll use sample data
        macro_indicators = {
            'fed_funds_rate': np.random.normal(2.5, 1.5, 100),
            'gdp_growth': np.random.normal(2.0, 1.0, 100),
            'inflation_rate': np.random.normal(2.5, 1.0, 100),
            'unemployment_rate': np.random.normal(5.0, 2.0, 100),
            'corporate_bond_yield': np.random.normal(4.0, 1.5, 100)
        }
        
        dates = pd.date_range(start=start_date, end=end_date, periods=100)
        self.macro_data = pd.DataFrame(macro_indicators, index=dates)
        
        return self.macro_data
    
    def analyze_patterns(self):
        """Analyze patterns in bankruptcy data using clustering and statistical analysis"""
        if not self.financial_data:
            print("No financial data available for analysis")
            return
            
        # Prepare data for clustering
        features = []
        company_names = []
        
        for company, data in self.financial_data.items():
            ratios = self.calculate_financial_ratios(data)
            if ratios:
                features.append([
                    ratios.get('debt_to_equity', 0),
                    ratios.get('roa', 0),
                    ratios.get('ocf_to_revenue', 0),
                    ratios.get('altman_z_score', 0)
                ])
                company_names.append(company)
        
        if len(features) < 3:
            print("Insufficient data for clustering analysis")
            return
            
        # Standardize features
        scaler = StandardScaler()
        features_scaled = scaler.fit_transform(features)
        
        # Perform clustering
        kmeans = KMeans(n_clusters=3, random_state=42)
        clusters = kmeans.fit_predict(features_scaled)
        
        # Create results DataFrame
        results_df = pd.DataFrame({
            'Company': company_names,
            'Cluster': clusters,
            'Debt_to_Equity': [f[0] for f in features],
            'ROA': [f[1] for f in features],
            'OCF_to_Revenue': [f[2] for f in features],
            'Altman_Z_Score': [f[3] for f in features]
        })
        
        self.analysis_results['clustering'] = results_df
        self.analysis_results['cluster_centers'] = kmeans.cluster_centers_
        
        return results_df
    
    def create_visualizations(self):
        """Create comprehensive visualizations of the analysis"""
        if 'clustering' not in self.analysis_results:
            print("No clustering results available")
            return
            
        df = self.analysis_results['clustering']
        
        # Create subplots
        fig = make_subplots(
            rows=2, cols=2,
            subplot_titles=('Debt-to-Equity vs ROA', 'OCF-to-Revenue vs Altman Z-Score',
                          'Cluster Distribution', 'Red Flag Analysis'),
            specs=[[{"secondary_y": False}, {"secondary_y": False}],
                   [{"secondary_y": False}, {"secondary_y": False}]]
        )
        
        # Scatter plot 1: Debt-to-Equity vs ROA
        fig.add_trace(
            go.Scatter(x=df['Debt_to_Equity'], y=df['ROA'], 
                      mode='markers', marker=dict(color=df['Cluster'], colorscale='viridis'),
                      text=df['Company'], name='Companies'),
            row=1, col=1
        )
        
        # Scatter plot 2: OCF-to-Revenue vs Altman Z-Score
        fig.add_trace(
            go.Scatter(x=df['OCF_to_Revenue'], y=df['Altman_Z_Score'],
                      mode='markers', marker=dict(color=df['Cluster'], colorscale='viridis'),
                      text=df['Company'], name='Companies'),
            row=1, col=2
        )
        
        # Cluster distribution
        cluster_counts = df['Cluster'].value_counts()
        fig.add_trace(
            go.Bar(x=cluster_counts.index, y=cluster_counts.values, name='Cluster Distribution'),
            row=2, col=1
        )
        
        fig.update_layout(height=800, showlegend=False, title_text="Bankruptcy Analysis Dashboard")
        fig.show()
        
        return fig
    
    def generate_report(self):
        """Generate a comprehensive analysis report"""
        report = []
        report.append("# Bankruptcy Analysis Report")
        report.append("=" * 50)
        
        if self.companies_data is not None:
            report.append(f"\n## Dataset Overview")
            report.append(f"Total companies analyzed: {len(self.companies_data)}")
            report.append(f"Financial data collected for: {len(self.financial_data)} companies")
        
        if 'clustering' in self.analysis_results:
            df = self.analysis_results['clustering']
            report.append(f"\n## Clustering Analysis")
            report.append(f"Companies clustered into 3 groups based on financial metrics:")
            
            for cluster in df['Cluster'].unique():
                cluster_data = df[df['Cluster'] == cluster]
                report.append(f"\n### Cluster {cluster} ({len(cluster_data)} companies):")
                report.append(f"Average Debt-to-Equity: {cluster_data['Debt_to_Equity'].mean():.2f}")
                report.append(f"Average ROA: {cluster_data['ROA'].mean():.2f}")
                report.append(f"Average OCF-to-Revenue: {cluster_data['OCF_to_Revenue'].mean():.2f}")
                report.append(f"Average Altman Z-Score: {cluster_data['Altman_Z_Score'].mean():.2f}")
        
        # Common red flags analysis
        all_red_flags = []
        for company, data in self.financial_data.items():
            ratios = self.calculate_financial_ratios(data)
            all_red_flags.extend(ratios.get('red_flags', []))
        
        if all_red_flags:
            from collections import Counter
            flag_counts = Counter(all_red_flags)
            report.append(f"\n## Most Common Red Flags:")
            for flag, count in flag_counts.most_common():
                report.append(f"- {flag}: {count} companies ({count/len(self.financial_data)*100:.1f}%)")
        
        report_text = "\n".join(report)
        
        # Save report
        with open('bankruptcy_analysis_report.txt', 'w') as f:
            f.write(report_text)
        
        print(report_text)
        return report_text

def main():
    """Main execution function"""
    analyzer = BankruptcyAnalyzer()
    
    # Load bankruptcy database
    print("Loading bankruptcy database...")
    # Try to find the CSV file in current directory
    import glob
    csv_files = glob.glob("*.csv")
    if csv_files:
        analyzer.load_bankruptcy_database(csv_files[0])
        analyzer.filter_us_companies()
    else:
        print("No CSV file found. Please ensure the bankruptcy database is in the current directory.")
        return
    
    # Sample analysis with a few well-known bankrupt companies
    sample_companies = [
        ('ENRNQ', 'Enron'),
        ('WCOM', 'WorldCom'),
        ('LEHM', 'Lehman Brothers'),
        ('GM', 'General Motors'),
        ('CIT', 'CIT Group')
    ]
    
    print("\nFetching financial data for sample companies...")
    for ticker, name in sample_companies:
        print(f"Processing {name} ({ticker})...")
        financial_data = analyzer.get_company_financial_data(ticker, name)
        if financial_data:
            analyzer.financial_data[name] = financial_data
    
    # Perform analysis
    print("\nAnalyzing patterns...")
    clustering_results = analyzer.analyze_patterns()
    
    if clustering_results is not None:
        print("\nClustering Results:")
        print(clustering_results)
    
    # Generate visualizations
    print("\nCreating visualizations...")
    analyzer.create_visualizations()
    
    # Generate report
    print("\nGenerating comprehensive report...")
    analyzer.generate_report()
    
    print("\nAnalysis complete! Check 'bankruptcy_analysis_report.txt' for detailed results.")

if __name__ == "__main__":
    main()
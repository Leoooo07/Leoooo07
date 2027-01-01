"""Check public demo pages without submitting data or running remote code."""
import concurrent.futures
import time
import urllib.request

base = 'https://hemantlabs.github.io/'
targets = {name+'/'+name+'.html': name for name in [
    'PaisePair','StatementCheck','DueLens','RefundTally','BufferDays','LeoFinanceOS'
]}
targets['LeoFinanceOS/LeoFinanceOS.html']='Leo Finance OS'
targets['hemantlabs/']='Hemant Raut'
targets['hemantlabs/audit-duel.html']='Audit Duel'
targets['ControlCrashTest/ControlCrashTest.html']='ControlCrashTest'
targets['hemantlabs/cash-trace.html']='Cash Trace'
targets['MarginBridge/']='MarginBridge'
targets['The-CFO-Challenge/']='The CFO Challenge'
targets['The-CFO-Challenge/investigation.html']='The Missing ₹12 Lakh'

def check(item):
    path, title = item
    for delay in (0,10,30):
        time.sleep(delay)
        try:
            req = urllib.request.Request(base+path, headers={'User-Agent':'FinancePortfolioHealth/1.0'})
            with urllib.request.urlopen(req, timeout=15) as response:
                body = response.read(500000).decode('utf-8')
                if response.status==200 and '<title>'+title in body and '<h1' in body:
                    return True
                reason = 'Unexpected page or title'
        except (OSError, UnicodeError) as error:
            reason = str(error)
    print(path, reason)
    return False

with concurrent.futures.ThreadPoolExecutor(4) as pool:
    results = list(pool.map(check, targets.items()))
print(f'{sum(results)}/{len(results)} pages available')
raise SystemExit(0 if all(results) else 1)

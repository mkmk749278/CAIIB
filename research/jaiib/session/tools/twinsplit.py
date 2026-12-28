import re
D='research/jaiib/tasks/github_test/'
J={'14':[('21','NRI accounts, residence, LRS, travel money, TCS, property',r'\bN-?R-?[IEO]s?\b|N-R-|NRE|NRO|FCNR|F-C-N-R|\bLRS\b|L-R-S|remittance scheme|resident|\bTCS\b|T-C-S|travel|tour|abroad to stud|gift|two hundred and fifty thousand|250,000|emigrat|P-?I-?O|O-?C-?I'),
 ('22','Exports, imports, letters of credit, Incoterms, ECGC, factoring, trade credit',r'export|import|letter of credit|letters of credit|\bL-?C\b|bill of lading|incoterm|\bF-?O-?B|\bC-?I-?F|E-?C-?G-?C|factor|forfait|packing|shipping|shipment|trade credit|EDPMS|IDPMS|crystallis|U-?C-?P'),
 ('23','Exchange rates, forwards, nostro, dealing, ECB, FDI, FEMA penalties and all other foreign exchange lines',None)],
'18':[('24','NBFCs, housing finance companies, asset reconstruction, microfinance, and their numbers',r'N-?B-?F-?C|non-bank|housing finance|\bH-?F-?C|reconstruction|\bA-?R-?C\b|microfinance|M-?F-?I|core investment|upper layer|base layer|primary dealer'),
 ('25','RRBs, co-operative banks, NABARD, SIDBI, NHB, EXIM, NaBFID, MUDRA, small finance and payments banks',r'R-?R-?B|regional rural|co-?operative|NABARD|SIDBI|\bN-?H-?B|National Housing Bank|EXIM|Exim|NaBFID|MUDRA|small finance bank|payments? bank|local area'),
 ('26','Bank licences, ownership, directors, branches, RBI, Deposit Insurance and all other institution lines',None)]}
for o,gs in J.items():
    t=open(D+f'TWIN_{o}.md').read(); head,body=t.split('## The lines\n',1)
    out={g[0]:{} for g in gs}; n=0
    cls=None
    for l in body.splitlines():
        if l.startswith('### '): cls=l; continue
        if not l.strip(): continue
        n+=1; hit=[g[0] for g in gs if g[2] and re.search(g[2],l)] or [gs[-1][0]]
        # lines of two topics stand in both
        for h in hit: out[h].setdefault(cls,[]).append(l)
    tot=set()
    for num,title,_ in gs:
        h=re.sub(r'^# .*',f'# TWIN_{num}: {title}: do our own courses contradict each other?',head,count=1).replace(f'TWIN_{o}',f'TWIN_{num}')
        s=h+'## The lines\n'+''.join(f'\n{c}\n'+'\n'.join(x)+'\n' for c,x in out[num].items())
        open(f'.cache/T{num}.md','w').write(s); tot|={(c,l) for c,x in out[num].items() for l in x}
        print(num,len(s.encode()),s.count('\n'),title[:40])
    print(o,'lines',n,'placed',len(tot))

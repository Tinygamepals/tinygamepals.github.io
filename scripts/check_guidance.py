from pathlib import Path
import re
root=Path(__file__).resolve().parents[1]
paths=[root/'AGENTS.md',root/'HANDOFF_GUIDELINES.md']
for name in ('ENGINEERING_GUIDELINES.md','UI_DESIGN_SPEC.md','PRODUCT_GUIDANCE.md','TESTING_AND_RELEASE.md'):
    assert 'docs/'+name in paths[0].read_text(), name
    paths.append(root/'docs'/name)
for folder in (root/'games').iterdir():
    if (folder/'index.html').is_file():
        entry=folder/'AGENTS.md'
        assert '../../AGENTS.md' in entry.read_text(), entry
        paths.append(entry)
        paths.extend(p for p in folder.glob('*.md') if p.name in ('ARCHITECTURE.md','PRODUCT_GUIDANCE.md','UI_DESIGN_SPEC.md'))
for path in paths:
    for target in re.findall(r'\]\(([^)\s]+)\)',path.read_text()):
        target=target.split('#')[0]
        if ':' not in target and target.endswith('.md'):
            assert (path.parent/target).is_file(), (path,target)
print('Guidance links valid')

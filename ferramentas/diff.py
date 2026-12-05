"""Compara duas pastas de screenshots do snap.js e mostra onde mudou.

Uso:  python3 diff.py base depois
Saída por tela: "idêntico", ou as faixas de altura (em px) onde há diferença, e uma imagem
diff-<tela>.png com as diferenças em vermelho. Requer Pillow (pip install pillow).
"""
import sys
from PIL import Image, ImageChops

antes, depois = sys.argv[1], sys.argv[2]
for tela in ('desktop', 'celular'):
    a = Image.open(f'{antes}/{tela}.png').convert('RGB')
    b = Image.open(f'{depois}/{tela}.png').convert('RGB')
    altura = min(a.height, b.height)
    if a.size != b.size:
        print(f'{tela}: altura mudou de {a.height} para {b.height} px; comparando os primeiros {altura} px')
    mascara = ImageChops.difference(a.crop((0, 0, a.width, altura)), b.crop((0, 0, b.width, altura))) \
        .convert('L').point(lambda v: 255 if v > 24 else 0)
    if not mascara.getbbox():
        print(f'{tela}: idêntico')
        continue
    linhas = [y for y in range(0, altura, 4) if mascara.crop((0, y, a.width, y + 4)).getbbox()]
    faixas, inicio, ultimo = [], linhas[0], linhas[0]
    for y in linhas[1:]:
        if y - ultimo > 40:
            faixas.append((inicio, ultimo + 4)); inicio = y
        ultimo = y
    faixas.append((inicio, ultimo + 4))
    print(f'{tela}: diferente em ' + ', '.join(f'{i}–{f}px' for i, f in faixas))
    marcado = b.crop((0, 0, b.width, altura)).copy()
    marcado.paste((255, 0, 0), mask=mascara)
    marcado.save(f'diff-{tela}.png')

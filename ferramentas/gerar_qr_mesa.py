"""
QR Code e display de mesa do "Elea à Mesa" (cardápio visual: site/elea-a-mesa.html).

    python ferramentas/gerar_qr_mesa.py

Gera em materiais/qr-mesa/:
  qr-elea-a-mesa.svg / .png    só o QR (vetor / 2000 px)
  display-mesa.svg             display vertical 10 x 15 cm (vetor; é a fonte do layout)
  display-mesa.png             display em 300 dpi (1181 x 1772 px)
  display-mesa.pdf             display para gráfica (vetor, 10 x 15 cm, fontes embutidas)
  mockup-display-mesa.png      MOCKUP CONCEITUAL (display na mesa + a página no celular)
Precisa: pip install segno, e Google Chrome ou Microsoft Edge instalado (PNG, PDF e mockup).

>>> PARA TROCAR O LINK: mude URL_MESA, ponha PROVISORIA = False e rode de novo. <<<
"""
import base64, shutil, socket, subprocess, sys, tempfile, time
from pathlib import Path

import segno

# Link DEMONSTRATIVO: site de teste no GitHub Pages. Só abre depois que a página subir para o GitHub (git push).
# Final sugerido: https://<domínio da Elea>/mesa  (ou /elea-a-mesa no Firebase, que já tira o .html)
URL_MESA = "https://matheus-ferrari.github.io/Elea-forneria-2026/site/elea-a-mesa.html"
PROVISORIA = True  # True = imprime "QR demonstrativo · link provisório" no display

RAIZ = Path(__file__).resolve().parent.parent
SITE = RAIZ / "site"
SAIDA = RAIZ / "materiais" / "qr-mesa"
ESCURO, CLARO = "#4A3423", "#FBF7F0"  # marrom da Elea sobre papel: contraste alto, leitura garantida
FONTES = "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;1,500&family=DM+Sans:wght@400;600;700&display=block"


def b64(p):
    return "data:image/png;base64," + base64.b64encode(p.read_bytes()).decode()


def caminho_qr(qr):
    """QR como um único <path> (módulos escuros, um retângulo por sequência na linha)."""
    d = []
    for y, linha in enumerate(qr.matrix):
        x = 0
        while x < len(linha):
            if linha[x]:
                ini = x
                while x < len(linha) and linha[x]:
                    x += 1
                d.append(f"M{ini} {y}h{x - ini}v1h-{x - ini}z")
            else:
                x += 1
    return "".join(d), len(qr.matrix)


def display_svg(qr):
    d, n = caminho_qr(qr)
    lado, qx, qy = 400, 300, 650  # QR de 4 cm; o cartão em volta dá a margem de silêncio (≥ 4 módulos)
    aviso = ('<text x="500" y="1268" class="d" font-size="15" font-weight="700" letter-spacing="3" fill="#6B2E2E" '
             'text-anchor="middle">QR DEMONSTRATIVO · LINK PROVISÓRIO</text>') if PROVISORIA else ""
    return f'''<svg xmlns="http://www.w3.org/2000/svg" width="100mm" height="150mm" viewBox="0 0 1000 1500">
<title>Elea à Mesa: display de mesa com QR Code</title>
<style>@import url('{FONTES.replace("&", "&amp;")}');
.s{{font-family:'Cormorant Garamond',Georgia,serif}} .d{{font-family:'DM Sans',Arial,sans-serif}}</style>
<rect width="1000" height="1500" fill="#F5EFE6"/>
<rect x="34" y="34" width="932" height="1242" rx="22" fill="none" stroke="#D9C8B2" stroke-width="1.5"/>
<image href="{b64(SITE / "assets/img/brand/logo-elea-caramelo.png")}" x="410" y="72" width="180" height="180"/>
<text x="505" y="302" class="d" font-size="24" font-weight="700" letter-spacing="10" fill="#8A5F36" text-anchor="middle">ELEA FORNERIA</text>
<text x="500" y="412" class="s" font-size="92" font-weight="500" fill="#4A3423" text-anchor="middle">Descubra</text>
<text x="500" y="500" class="s" font-size="92" font-weight="500" font-style="italic" fill="#7A5A3A" text-anchor="middle">nossos sabores</text>
<path d="M400 552h200" stroke="#A97A4C" stroke-width="1.5"/>
<rect x="494" y="546" width="12" height="12" transform="rotate(45 500 552)" fill="#F5EFE6" stroke="#A97A4C" stroke-width="1.5"/>
<rect x="240" y="590" width="520" height="520" rx="28" fill="{CLARO}" stroke="#D9C8B2" stroke-width="2"/>
<path transform="translate({qx} {qy}) scale({lado / n})" fill="{ESCURO}" shape-rendering="crispEdges" d="{d}"/>
<text x="500" y="1176" class="d" font-size="31" fill="#2F2A26" text-anchor="middle">Aponte a câmera do seu celular</text>
<text x="500" y="1220" class="d" font-size="31" fill="#2F2A26" text-anchor="middle">e explore nosso cardápio visual.</text>
{aviso}
<rect y="1310" width="1000" height="190" fill="#7A5A3A"/>
<text x="500" y="1398" class="s" font-size="46" font-weight="500" font-style="italic" fill="#F5EFE6" text-anchor="middle">Cucina, vino e buoni incontri.</text>
<text x="502" y="1450" class="d" font-size="17" font-weight="600" letter-spacing="5" fill="#D9C8B2" text-anchor="middle">ELEA À MESA · CARDÁPIO VISUAL</text>
</svg>'''


def navegador():
    for c in [r"C:\Program Files\Google\Chrome\Application\chrome.exe", r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
              shutil.which("chrome"), shutil.which("google-chrome"), shutil.which("msedge")]:
        if c and Path(c).exists():
            return c
    sys.exit("Chrome/Edge não encontrado: os arquivos SVG foram gerados, mas PNG/PDF/mockup não.")


def chrome(html, *args):
    subprocess.run([navegador(), "--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
                    "--virtual-time-budget=10000", *args, html.as_uri()], check=True, capture_output=True)


def mockup(tmp, porta):
    foto = (SITE / "assets/img/ambiente/mesa-varanda.webp").as_uri()
    disp = (SAIDA / "display-mesa.png").as_uri()
    html = tmp / "mockup.html"
    html.write_text(f'''<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="{FONTES}">
<style>
html,body{{margin:0;width:1600px;height:1100px;overflow:hidden;font-family:'DM Sans',sans-serif}}
.fundo{{position:absolute;inset:-30px;background:url({foto}) center/cover;filter:blur(7px) brightness(.62) saturate(.9)}}
.mesa{{position:absolute;left:0;right:0;bottom:0;height:330px;background:linear-gradient(#6b4a2fcc,#3b2717 70%);box-shadow:0 -1px 0 #8a6444}}
.disp{{position:absolute;left:330px;bottom:250px;width:430px;transform:perspective(1600px) rotateY(12deg);transform-origin:bottom center}}
.disp img{{display:block;width:100%;border-radius:4px;box-shadow:0 30px 60px -20px rgba(0,0,0,.7)}}
.base{{position:absolute;left:300px;bottom:214px;width:500px;height:46px;border-radius:6px;background:linear-gradient(#a2774f,#6e4c30);box-shadow:0 26px 40px -12px rgba(0,0,0,.75)}}
.cel{{position:absolute;left:930px;bottom:120px;width:318px;height:670px;padding:12px;border-radius:52px;background:#1d1a17;box-shadow:0 40px 70px -20px rgba(0,0,0,.8),inset 0 0 0 2px #3a332d;transform:rotate(-5deg)}}
.cel div{{width:294px;height:646px;border-radius:40px;overflow:hidden;background:#FBF7F0}}
.cel iframe{{border:0;width:390px;height:857px;transform:scale(.754);transform-origin:0 0}}
.tag{{position:absolute;left:40px;top:34px;padding:10px 18px;border-radius:99px;background:rgba(245,239,230,.92);color:#4A3423;font-size:15px;font-weight:700;letter-spacing:.14em;text-transform:uppercase}}
</style>
<div class="fundo"></div><div class="mesa"></div>
<div class="base"></div><div class="disp"><img src="{disp}"></div>
<div class="cel"><div><iframe src="http://127.0.0.1:{porta}/elea-a-mesa.html"></iframe></div></div>
<p class="tag">Mockup conceitual · Elea à Mesa</p>''', encoding="utf-8")
    chrome(html, "--window-size=1600,1100", f"--screenshot={SAIDA / 'mockup-display-mesa.png'}")


def main():
    SAIDA.mkdir(parents=True, exist_ok=True)
    qr = segno.make(URL_MESA, error="m")
    qr.save(SAIDA / "qr-elea-a-mesa.svg", scale=10, border=4, dark=ESCURO, light=CLARO)
    qr.save(SAIDA / "qr-elea-a-mesa.png", scale=max(1, 2000 // (len(qr.matrix) + 8)), border=4, dark=ESCURO, light=CLARO)
    svg = display_svg(qr)
    (SAIDA / "display-mesa.svg").write_text(svg, encoding="utf-8")

    with tempfile.TemporaryDirectory() as t:
        tmp = Path(t)
        corpo = svg.split("\n", 1)[1]  # sem a tag <svg> de abertura: o wrapper define o tamanho
        png = tmp / "png.html"
        png.write_text(f'<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="{FONTES}"><style>html,body{{margin:0}}svg{{display:block}}</style>'
                       f'<svg xmlns="http://www.w3.org/2000/svg" width="1181" height="1772" viewBox="0 0 1000 1500">{corpo}', encoding="utf-8")
        chrome(png, "--window-size=1181,1772", f"--screenshot={SAIDA / 'display-mesa.png'}")
        pdf = tmp / "pdf.html"
        pdf.write_text(f'<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="{FONTES}"><style>@page{{size:100mm 150mm;margin:0}}html,body{{margin:0}}svg{{display:block}}</style>'
                       f'<svg xmlns="http://www.w3.org/2000/svg" width="100mm" height="150mm" viewBox="0 0 1000 1500">{corpo}', encoding="utf-8")
        chrome(pdf, "--no-pdf-header-footer", "--print-to-pdf-no-header", f"--print-to-pdf={SAIDA / 'display-mesa.pdf'}")

        # mockup: serve site/ só durante a captura, para o celular mostrar a página de verdade
        with socket.socket() as s:
            s.bind(("127.0.0.1", 0)); porta = s.getsockname()[1]
        srv = subprocess.Popen([sys.executable, "-m", "http.server", str(porta), "-b", "127.0.0.1", "-d", str(SITE)],
                               stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        try:
            time.sleep(1)
            mockup(tmp, porta)
        finally:
            srv.terminate()

    print(f"QR -> {URL_MESA}{'  (DEMONSTRATIVO)' if PROVISORIA else ''}\nArquivos em {SAIDA}:")
    for f in sorted(SAIDA.iterdir()):
        print("  ", f.name)


if __name__ == "__main__":
    main()

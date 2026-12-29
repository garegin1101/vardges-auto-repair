# Builds the English and Spanish service-area pages from service-areas-data.ps1.
# Run from anywhere:  powershell -ExecutionPolicy Bypass -File _tools\build-service-areas.ps1
# It rewrites service-areas/*.html and es/areas-de-servicio/*.html. Edit the data file, not the output.

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
. (Join-Path $PSScriptRoot 'service-areas-data.ps1')

$site = 'https://starlinecollision.com'
$addr = '2225 Long Beach Ave, Los Angeles, CA 90058'
$phoneHref = 'tel:+13236774777'
$phone = '(323) 677-4777'
$utf8 = New-Object System.Text.UTF8Encoding($false)
$bySlug = @{}; foreach ($a in $Areas) { $bySlug[$a.slug] = $a }

function Esc([string]$s) { $s.Replace('&','&amp;').Replace('<','&lt;').Replace('>','&gt;').Replace('"','&quot;') }
function Json($o) { ($o | ConvertTo-Json -Depth 12 -Compress).Replace('</','<\/') }
function Save([string]$rel, [string]$html) {
  $p = Join-Path $root $rel
  New-Item -ItemType Directory -Force (Split-Path $p) | Out-Null
  [IO.File]::WriteAllText($p, $html, $utf8)
}
# "de el centro" -> "del centro"
function De([string]$n) { if ($n.StartsWith('el ')) { 'del ' + $n.Substring(3) } else { 'de ' + $n } }
function EsTitle($a) { if ($a.nameEsTitle) { $a.nameEsTitle } else { $a.nameEs } }

$provider = [ordered]@{
  '@type'='AutoBodyShop'; '@id'="$site/#autobodyshop"; name='Starline Collision Center'; url="$site/"
  telephone='+13236774777'
  address=[ordered]@{ '@type'='PostalAddress'; streetAddress='2225 Long Beach Ave'; addressLocality='Los Angeles'; addressRegion='CA'; postalCode='90058'; addressCountry='US' }
}

$L = @{
  en = @{
    lang='en'; locale='en_US'; dir='service-areas'; home='/'; est='/free-estimate/'; book='/booking.html'
    hubTitle='Service Areas'; switchLabel='Español'; otherDir='es/areas-de-servicio'; otherLang='es'
    services=@(
      @('/collision-repair.html','Collision Repair'), @('/bumper-repair.html','Bumper Repair'),
      @('/auto-paint-refinishing.html','Auto Paint &amp; Refinishing'), @('/frame-structural-repair.html','Frame &amp; Structural Repair'),
      @('/aluminum-repair.html','Aluminum Repair'), @('/dent-scratch-removal.html','Dent &amp; Scratch Removal'),
      @('/insurance-claims-assistance.html','Insurance Claims Assistance'), @('/towing.html','24/7 Towing'))
  }
  es = @{
    lang='es-US'; locale='es_US'; dir='es/areas-de-servicio'; home='/es/'; est='/es/estimado-gratis/'; book='/es/booking.html'
    hubTitle='Áreas de servicio'; switchLabel='English'; otherDir='service-areas'; otherLang='en'
    services=@(
      @('/es/reparacion-de-choques.html','Reparación de choques'), @('/es/reparacion-de-defensas.html','Reparación de defensas'),
      @('/es/pintura-automotriz.html','Pintura automotriz'), @('/es/reparacion-de-chasis.html','Reparación de chasis'),
      @('/es/reparacion-de-aluminio.html','Reparación de aluminio'), @('/es/abolladuras-y-rayones.html','Abolladuras y rayones'),
      @('/es/reclamos-de-seguro.html','Reclamos de seguro'), @('/es/grua-24-horas.html','Grúa las 24 horas'))
  }
}

function Head($lg, $title, $desc, $url, $enUrl, $esUrl, [string[]]$ld) {
  $scripts = ($ld | % { "  <script type=`"application/ld+json`">$_</script>" }) -join "`n"
@"
<!DOCTYPE html>
<html lang="$($L[$lg].lang)">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>$(Esc $title)</title>
  <meta name="description" content="$(Esc $desc)" />
  <link rel="canonical" href="$url" />
  <link rel="alternate" hreflang="en-US" href="$enUrl" />
  <link rel="alternate" hreflang="es-US" href="$esUrl" />
  <link rel="alternate" hreflang="x-default" href="$enUrl" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="$url" />
  <meta property="og:title" content="$(Esc $title)" />
  <meta property="og:description" content="$(Esc $desc)" />
  <meta property="og:locale" content="$($L[$lg].locale)" />
  <meta property="og:site_name" content="Starline Collision Center" />
  <meta property="og:image" content="$site/images/auto-painting.webp" />
  <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
  <link rel="stylesheet" href="/style.css?v=mobile-fit-1" />
  <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;900&amp;family=Open+Sans:wght@400;600&amp;display=swap" rel="stylesheet" />
$scripts
  <script src="/google-tag.js" defer></script>
</head>
"@
}

function Body($lg, $switchHref, $inner) {
  $c = $L[$lg]
  $svc = ($c.services | % { "        <a href=`"$($_[0])`">$($_[1])</a>" }) -join "`n"
  $hubLabel = $c.hubTitle
  $openNote = if ($lg -eq 'en') { 'Shop open 24/7. Someone is on site at all hours to help after a collision.' } else { 'Taller abierto las 24 horas. Siempre hay alguien para ayudarle después de un choque.' }
  $svcHead = if ($lg -eq 'en') { 'Services' } else { 'Servicios' }
@"
<body>
  <header class="topbar">
    <a href="$($c.home)">Starline Collision Center</a>
    <a href="/$($c.dir)/">$hubLabel</a>
    <a href="$switchHref" lang="$($c.otherLang)">$($c.switchLabel)</a>
    <a href="$phoneHref">$phone</a>
  </header>
  <main class="section-dark services area-page">
    <div class="container">
$inner
    </div>
  </main>
  <footer class="footer">
    <div class="container footer-grid">
      <nav class="footer-services" aria-label="$svcHead">
        <h2>$svcHead</h2>
$svc
        <a href="/$($c.dir)/">$hubLabel</a>
      </nav>
      <div class="footer-contact">
        <h2>Starline Collision Center</h2>
        <p><a href="https://www.google.com/maps/dir/?api=1&amp;destination=2225%20Long%20Beach%20Ave%2C%20Los%20Angeles%2C%20CA%2090058&amp;travelmode=driving">$addr</a></p>
        <p><a href="$phoneHref">$phone</a></p>
        <p>$openNote</p>
      </div>
    </div>
  </footer>
  <a href="$phoneHref" class="fab-call" aria-label="Call Starline Collision Center">
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z" fill="white"/>
    </svg>
  </a>
</body>
</html>
"@
}

function Faq($items) {
  [ordered]@{ '@context'='https://schema.org'; '@type'='FAQPage'; mainEntity=@($items | % {
    [ordered]@{ '@type'='Question'; name=$_[0]; acceptedAnswer=[ordered]@{ '@type'='Answer'; text=$_[1] } } }) }
}
function Crumbs($items) {
  $i = 0
  [ordered]@{ '@context'='https://schema.org'; '@type'='BreadcrumbList'; itemListElement=@($items | % { $i++
    [ordered]@{ '@type'='ListItem'; position=$i; name=$_[0]; item=$_[1] } }) }
}

foreach ($a in $Areas) {
  $enUrl = "$site/service-areas/$($a.slug).html"
  $esUrl = "$site/es/areas-de-servicio/$($a.slug).html"
  $dirLink = 'https://www.google.com/maps/dir/?api=1&amp;origin=' + [uri]::EscapeDataString("$($a.name), CA") + '&amp;destination=2225%20Long%20Beach%20Ave%2C%20Los%20Angeles%2C%20CA%2090058&amp;travelmode=driving'
  $place = [ordered]@{ '@type'=$a.type; name="$($a.name), CA" }

  foreach ($lg in 'en','es') {
    $c = $L[$lg]
    if ($lg -eq 'en') {
      $n = $a.name
      $title = "Auto Body & Collision Repair Near $n | Starline"
      $desc = "Collision repair for $n drivers at $addr. Free photo estimates, help with insurance claims and 24/7 towing. English and Spanish."
      $h1 = "Auto Body and Collision Repair for $n Drivers"
      $faqs = @(
        @($a.faqQEn, $a.faqAEn),
        @("Do you work with my insurance company?", "Yes. We work with all insurance carriers and can prepare the estimate, photos and any supplement your insurer needs."),
        @("Is the estimate free?", "Yes. Send photos for a free initial estimate. An in-person inspection may find hidden damage that changes the final estimate.")
      )
      $t = @{ route="Getting to our shop from $n"; dirs="Directions from $n"; services='Services for your vehicle'; towing="Towing from $n"; nearby='Other areas we serve'; faq='Frequently asked questions'; est='Request a Free Photo Estimate'; book='Book an Appointment'; all='All service areas'
              towTxt="If the car is not safe to drive, call $phone at any hour. We can help arrange a tow from $n to the shop. Do not drive if a tire rubs, fluid is leaking, lights are out, the hood will not latch or the steering feels different."
              svcTxt="We repair cars, SUVs and light trucks from $n at our shop on Long Beach Ave, with English- and Spanish-speaking staff." }
      $intro = $a.introEn; $route = $a.routeEn; $lt = $a.localTitleEn; $lb = $a.localEn
      $crumbs = @(@('Home',"$site/"), @('Service Areas',"$site/service-areas/"), @($n,$enUrl))
      $selfUrl = $enUrl; $switch = "/es/areas-de-servicio/$($a.slug).html"
      $nearName = { param($x) $x.name }
    } else {
      $n = $a.nameEs; $nt = EsTitle $a
      $title = "Taller de carrocería cerca $(De $n) | Starline"
      $desc = "Reparación de choques para conductores $(De $n) en $addr. Estimados gratis con fotos, ayuda con su seguro y grúa las 24 horas. Atendemos en español."
      $h1 = "Taller de carrocería y reparación de choques para conductores $(De $n)"
      $faqs = @(
        @($a.faqQEs, $a.faqAEs),
        @('¿Trabajan con mi compañía de seguros?', 'Sí. Trabajamos con todas las aseguradoras y podemos preparar el estimado, las fotos y cualquier suplemento que pida su aseguradora.'),
        @('¿El estimado es gratis?', 'Sí. Envíe fotos para un estimado inicial gratis. Una inspección en persona puede encontrar daños ocultos que cambien el estimado final.')
      )
      $t = @{ route="Cómo llegar al taller desde $n"; dirs="Ruta desde $n"; services='Servicios para su vehículo'; towing="Grúa desde $n"; nearby='Otras áreas que atendemos'; faq='Preguntas frecuentes'; est='Solicite un estimado gratis con fotos'; book='Reserve una cita'; all='Todas las áreas de servicio'
              towTxt="Si el auto no es seguro para manejar, llame al $phone a cualquier hora. Le ayudamos a coordinar una grúa $(De $n) hasta el taller. No lo maneje si una llanta roza, hay una fuga, hay luces apagadas, el cofre no cierra o la dirección se siente diferente."
              svcTxt="Reparamos autos, SUV y camionetas ligeras $(De $n) en nuestro taller de Long Beach Ave, con personal que habla español e inglés." }
      $intro = $a.introEs; $route = $a.routeEs; $lt = $a.localTitleEs; $lb = $a.localEs
      $crumbs = @(@('Inicio',"$site/es/"), @('Áreas de servicio',"$site/es/areas-de-servicio/"), @($nt,$esUrl))
      $selfUrl = $esUrl; $switch = "/service-areas/$($a.slug).html"
      $nearName = { param($x) EsTitle $x }
    }

    $service = [ordered]@{ '@context'='https://schema.org'; '@type'='Service'; serviceType='Auto body and collision repair'; name=$h1; description=$desc; url=$selfUrl; areaServed=$place; provider=$provider }
    $ld = @((Json $service), (Json (Faq $faqs)), (Json (Crumbs $crumbs)))

    $svcLinks = ($c.services | % { "<a href=`"$($_[0])`">$($_[1])</a>" }) -join ' · '
    $near = ($a.nearby | % { $x = $bySlug[$_]; "<li><a href=`"/$($c.dir)/$($x.slug).html`">$(Esc (& $nearName $x))</a></li>" }) -join ''
    $faqHtml = ($faqs | % { "        <details><summary>$(Esc $_[0])</summary><p>$(Esc $_[1])</p></details>" }) -join "`n"

    $inner = @"
      <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="$($c.home)">$($crumbs[0][0])</a> › <a href="/$($c.dir)/">$($crumbs[1][0])</a> › <span>$(Esc $crumbs[2][0])</span></nav>
      <div class="section-header">
        <h1>$(Esc $h1)</h1>
        <p class="section-desc">$(Esc $intro)</p>
        <div class="hero-btns">
          <a class="btn btn-gold" href="$($c.est)">$($t.est)</a>
          <a class="btn btn-outline" href="$($c.book)">$($t.book)</a>
        </div>
      </div>
      <section class="about-text">
        <h2>$(Esc $t.route)</h2>
        <p>$(Esc $route)</p>
        <p><a href="$dirLink" rel="noopener" target="_blank">$(Esc $t.dirs)</a> · <a href="$phoneHref">$phone</a></p>
      </section>
      <section class="about-text">
        <h2>$(Esc $lt)</h2>
        <p>$(Esc $lb)</p>
      </section>
      <section class="about-text">
        <h2>$(Esc $t.services)</h2>
        <p>$(Esc $t.svcTxt)</p>
        <p>$svcLinks</p>
      </section>
      <section class="about-text">
        <h2>$(Esc $t.towing)</h2>
        <p>$(Esc $t.towTxt)</p>
      </section>
      <section class="repair-faq">
        <h2>$($t.faq)</h2>
$faqHtml
      </section>
      <section class="about-text">
        <h2>$($t.nearby)</h2>
        <ul>$near</ul>
        <p><a href="/$($c.dir)/">$($t.all)</a></p>
      </section>
"@
    $rel = "$($c.dir)/$($a.slug).html"
    Save $rel ((Head $lg $title $desc $selfUrl $enUrl $esUrl $ld) + "`n" + (Body $lg $switch $inner))
  }
}

# Hub pages
foreach ($lg in 'en','es') {
  $c = $L[$lg]
  $enUrl = "$site/service-areas/"; $esUrl = "$site/es/areas-de-servicio/"
  if ($lg -eq 'en') {
    $title = 'Service Areas | Starline Collision Center, Los Angeles'
    $desc = 'Starline Collision Center serves Vernon, Huntington Park, Downtown LA, Boyle Heights, Commerce, South Gate and nearby areas from our shop at 2225 Long Beach Ave.'
    $h1 = 'Areas We Serve Around Los Angeles'
    $lead = "Our shop is at $addr, in the Central-Alameda area next to Vernon and just south of Downtown Los Angeles. These are the neighborhoods and cities closest to us. Wherever you are, you can start with a free photo estimate and we can help arrange towing."
    $selfUrl = $enUrl; $switch = '/es/areas-de-servicio/'; $est = 'Request a Free Photo Estimate'
    $items = ($Areas | % { "<li><a href=`"/service-areas/$($_.slug).html`">$(Esc $_.name)</a></li>" }) -join ''
    $crumbs = @(@('Home',"$site/"), @('Service Areas',$enUrl))
  } else {
    $title = 'Áreas de servicio | Starline Collision Center, Los Ángeles'
    $desc = 'Starline Collision Center atiende a Vernon, Huntington Park, el centro de Los Ángeles, Boyle Heights, Commerce, South Gate y áreas cercanas desde 2225 Long Beach Ave.'
    $h1 = 'Áreas que atendemos alrededor de Los Ángeles'
    $lead = "Nuestro taller está en $addr, en la zona de Central-Alameda, junto a Vernon y justo al sur del centro de Los Ángeles. Estas son las ciudades y vecindarios más cercanos. Esté donde esté, puede empezar con un estimado gratis con fotos y le ayudamos a coordinar una grúa."
    $selfUrl = $esUrl; $switch = '/service-areas/'; $est = 'Solicite un estimado gratis con fotos'
    $items = ($Areas | % { "<li><a href=`"/es/areas-de-servicio/$($_.slug).html`">$(Esc (EsTitle $_))</a></li>" }) -join ''
    $crumbs = @(@('Inicio',"$site/es/"), @('Áreas de servicio',$esUrl))
  }
  $page = [ordered]@{ '@context'='https://schema.org'; '@type'='CollectionPage'; name=$h1; url=$selfUrl; about=$provider }
  $ld = @((Json $page), (Json (Crumbs $crumbs)))
  $inner = @"
      <div class="section-header">
        <h1>$(Esc $h1)</h1>
        <p class="section-desc">$(Esc $lead)</p>
        <div class="hero-btns"><a class="btn btn-gold" href="$($c.est)">$est</a></div>
      </div>
      <section class="about-text">
        <ul class="area-list">$items</ul>
      </section>
"@
  Save "$($c.dir)/index.html" ((Head $lg $title $desc $selfUrl $enUrl $esUrl $ld) + "`n" + (Body $lg $switch $inner))
}
"Built $($Areas.Count) areas x 2 languages + 2 hub pages."

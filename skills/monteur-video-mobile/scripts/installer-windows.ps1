<#
Equivalent Windows de scripts/installer.sh du skill monteur-video-mobile.
Le script d origine est pour une session Linux dans le cloud Claude Code.
Ne jamais lancer installer.sh sous Windows.
Usage :
  powershell -ExecutionPolicy Bypass -File .\installer-windows.ps1
  powershell -ExecutionPolicy Bypass -File .\installer-windows.ps1 -Whisper
Relancable sans risque : il saute ce qui est deja installe.
Il finit par ATELIER PRET ou la liste de ce qui manque.
#>
param([switch]$Whisper)
$Manque = @()
function Ok { param($Msg) Write-Host "OK   $Msg" }
function Ko { param($Msg); Write-Host "MANQUE $Msg"; $script:Manque += $Msg }

# PATH de session : Node Windows et npm global de l utilisateur
$NodeDir = "C:\Program Files\nodejs"
$NpmDir = Join-Path $env:APPDATA "npm"
foreach ($d in @($NodeDir, $NpmDir)) {
    if (Test-Path $d) { $env:Path = "$d;$env:Path" }
}

# 1. Node 20 ou plus
$NodeOk = $false
if (Get-Command node.exe -ErrorAction SilentlyContinue) {
    $v = (& node.exe -p "process.versions.node.split('.')[0]" 2>$null)
    if ($v -and ([int]$v -ge 20)) { $NodeOk = $true; Ok "Node $(& node.exe --version)" }
}
if (-not $NodeOk -and (Get-Command winget.exe -ErrorAction SilentlyContinue)) {
    Write-Host "Node manquant : installation par winget OpenJS.NodeJS.LTS"
    winget install --id OpenJS.NodeJS.LTS --exact --scope user --accept-package-agreements --accept-source-agreements --silent --disable-interactivity | Select-Object -Last 3
    if (Get-Command node.exe -ErrorAction SilentlyContinue) {
        $v = (& node.exe -p "process.versions.node.split('.')[0]" 2>$null)
        if ($v -and ([int]$v -ge 20)) { $NodeOk = $true; Ok "Node $(& node.exe --version)" }
    }
}
if (-not $NodeOk) { Ko "Node 20 ou plus https://nodejs.org" }

# 2. FFmpeg puis ffprobe
$FfmpegOk = [bool](Get-Command ffmpeg.exe -ErrorAction SilentlyContinue)
if (-not $FfmpegOk) {
    # Repli propre sans admin : le binaire fourni par le paquet Python imageio-ffmpeg
    $Py = "C:\Users\pisti\AppData\Local\Programs\Python\Python312\python.exe"
    if (Test-Path $Py) {
        $Exe = (& $Py -c "import imageio_ffmpeg; print(imageio_ffmpeg.get_ffmpeg_exe())" 2>$null)
        if ($Exe -and (Test-Path $Exe)) {
            $env:Path = "$(Split-Path $Exe);$env:Path"
            $FfmpegOk = [bool](Get-Command ffmpeg.exe -ErrorAction SilentlyContinue)
            if ($FfmpegOk) { Ok "FFmpeg via imageio-ffmpeg $Exe" }
        }
    }
}
if (-not $FfmpegOk -and (Get-Command winget.exe -ErrorAction SilentlyContinue)) {
    Write-Host "FFmpeg manquant : installation par winget Gyan.FFmpeg"
    winget install --id Gyan.FFmpeg --exact --scope user --accept-package-agreements --accept-source-agreements --silent --disable-interactivity | Select-Object -Last 3
    $FfmpegOk = [bool](Get-Command ffmpeg.exe -ErrorAction SilentlyContinue)
}
if ($FfmpegOk) {
    $line = (& ffmpeg.exe -version 2>$null | Select-Object -First 1)
    Ok "FFmpeg $line"
} else { Ko "FFmpeg, installer Gyan.FFmpeg par winget ou pip install imageio-ffmpeg" }

# 3. Outils de sauvegarde : Compress-Archive et tar de Windows suffisent
if (Get-Command tar.exe -ErrorAction SilentlyContinue) { Ok "tar Windows" } else { Ko "tar Windows absent" }
Ok "zip PowerShell Compress-Archive integre"

# 4. HyperFrames en global par npm.cmd, jamais npm.ps1 bloque par la politique locale
$HfCmd = $null
if (Get-Command hyperframes.cmd -ErrorAction SilentlyContinue) { $HfCmd = "hyperframes.cmd" }
elseif ($NodeOk -and (Get-Command npm.cmd -ErrorAction SilentlyContinue)) {
    Write-Host "HyperFrames manquant : npm.cmd install -g hyperframes"
    & npm.cmd install -g hyperframes 2>&1 | Select-Object -Last 5
    if (Get-Command hyperframes.cmd -ErrorAction SilentlyContinue) { $HfCmd = "hyperframes.cmd" }
}
if ($HfCmd) {
    $hv = (& $HfCmd --version 2>$null | Select-Object -Last 1)
    Ok "HyperFrames $hv"
} else {
    $nv = (& npx.cmd --yes hyperframes --version 2>$null | Select-Object -Last 1)
    if ($nv) { $HfCmd = "npx.cmd"; Ok "HyperFrames via npx $nv" } else { Ko "HyperFrames par npm.cmd install -g hyperframes" }
}

if ($HfCmd) {
    # 5. Skills HyperFrames pour Claude Code
    $SkillsDir = Join-Path $env:USERPROFILE ".claude\skills"
    $HasHfSkills = $false
    if (Test-Path $SkillsDir) {
        $HasHfSkills = [bool](Get-ChildItem $SkillsDir -Directory -ErrorAction SilentlyContinue | Where-Object { $_.Name -like "hyperframes*" })
    }
    if ($HasHfSkills) { Ok "skills HyperFrames deja la" }
    else {
        if ($HfCmd -eq "hyperframes.cmd") { & hyperframes.cmd skills 2>&1 | Select-Object -Last 5 }
        else { & npx.cmd --yes skills add heygen-com/hyperframes -y 2>&1 | Select-Object -Last 5 }
        if (Test-Path $SkillsDir) {
            $HasHfSkills = [bool](Get-ChildItem $SkillsDir -Directory -ErrorAction SilentlyContinue | Where-Object { $_.Name -like "hyperframes*" })
        }
        if ($HasHfSkills) { Ok "skills HyperFrames installes" } else { Ko "skills HyperFrames, hyperframes skills ou npx skills add heygen-com/hyperframes -y" }
    }

    # 6. Navigateur de rendu
    if ($HfCmd -eq "hyperframes.cmd") { & hyperframes.cmd browser ensure 2>&1 | Select-Object -Last 3 }
    else { & npx.cmd --yes hyperframes browser ensure 2>&1 | Select-Object -Last 3 }
    Ok "navigateur de rendu demande a hyperframes browser ensure"

    # 7. Transcription francaise en option, modele small comme dans le skill
    if ($Whisper -and $FfmpegOk) {
        $Tmp = Join-Path $env:TEMP ("monteur-whisper-" + [guid]::NewGuid().ToString("N"))
        New-Item -ItemType Directory -Force -Path $Tmp | Out-Null
        & ffmpeg.exe -hide_banner -loglevel error -f lavfi -i "sine=frequency=440:duration=1" -ar 16000 -ac 1 "$Tmp\essai.wav"
        Push-Location $Tmp
        if ($HfCmd -eq "hyperframes.cmd") { & hyperframes.cmd transcribe essai.wav --model small --language fr 2>&1 | Select-Object -Last 5 }
        else { & npx.cmd --yes hyperframes transcribe essai.wav --model small --language fr 2>&1 | Select-Object -Last 5 }
        Pop-Location
        Remove-Item -Recurse -Force $Tmp -ErrorAction SilentlyContinue
        Ok "Whisper demande avec le modele small en francais, verifier le message juste au dessus"
    }
}

# Bilan disque
$C = Get-PSDrive C
Write-Host ("Disque libre sur C : {0:N1} Go" -f ($C.Free / 1GB))
if ($Manque.Count -eq 0) { Write-Host "ATELIER PRET"; exit 0 }
Write-Host ("A REGARDER : " + ($Manque -join " ; "))
exit 1

# REA runs outside the Angular dependency tree. Invoke from PowerShell.
$ErrorActionPreference = 'Stop'
$version = '6.10.1'
$prefix = Join-Path $env:LOCALAPPDATA "luz-violeta-harness/rea-$version"
$entry = Join-Path $prefix 'node_modules/rea-agents/scripts/rea.mjs'

$runtime = Get-Command node.exe -All | Where-Object {
    $v = [version]((& $_.Source --version).TrimStart('v'))
    ($v.Major -eq 22 -and $v -ge [version]'22.23.4') -or
        ($v.Major -eq 24 -and $v -ge [version]'24.22.1') -or
        ($v -ge [version]'26.12.1')
} | Select-Object -First 1
if (!$runtime) {
    throw 'REA requer Node ^22.23.4, ^24.22.1 ou >=26.12.1 no PATH deste processo.'
}

if ($args[0] -eq 'install') {
    $npmDir = Split-Path (Get-Command npm.cmd).Source
    $npmCli = Join-Path $npmDir 'node_modules/npm/bin/npm-cli.js'
    & $runtime.Source $npmCli install --prefix $prefix --no-save --no-package-lock --ignore-scripts --omit=optional --no-audit --no-fund "rea-agents@$version"
    exit $LASTEXITCODE
}

$commands = @('list-browser-targets', 'inspect-web-page', 'observe-web-session',
    'capture-web-screenshot', 'compare-web-screenshots', 'compare-web-captures')
if ($args[0] -notin $commands) {
    throw "Use install ou um dos comandos de observação: $($commands -join ', ')"
}
if (!(Test-Path -LiteralPath $entry)) {
    throw 'Prepare o runtime com .\tools\harness\rea.ps1 install'
}
& $runtime.Source $entry @args
exit $LASTEXITCODE

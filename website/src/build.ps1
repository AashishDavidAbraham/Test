$ErrorActionPreference = "Stop"
$src = Split-Path -Parent $MyInvocation.MyCommand.Path
$out = Join-Path (Split-Path -Parent $src) "index.html"

$parts = @(
  "$src\head.html",
  "$src\style.css",
  "$src\shell-top.html",
  "$src\content\m1.html",
  "$src\content\m2.html",
  "$src\content\m3.html",
  "$src\content\m4.html",
  "$src\content\cheatsheet.html",
  "$src\content\mech-labs.html",
  "$src\content\mindmap.html",
  "$src\content\pyqs.html",
  "$src\content\flashcards.html",
  "$src\content\mocktest.html",
  "$src\shell-bottom.html",
  "$src\js\core.js",
  "$src\js\m1.js",
  "$src\js\m2.js",
  "$src\js\m3.js",
  "$src\js\m4.js",
  "$src\js\flashcards.js",
  "$src\js\quiz.js"
)

$sb = [System.Text.StringBuilder]::new()
foreach ($p in $parts) {
  [void]$sb.AppendLine([System.IO.File]::ReadAllText($p, [System.Text.Encoding]::UTF8))
}
[void]$sb.AppendLine("</script>`n</body>`n</html>")
[System.IO.File]::WriteAllText($out, $sb.ToString(), [System.Text.Encoding]::UTF8)
Write-Host "Built $out ($((Get-Item $out).Length) bytes)"

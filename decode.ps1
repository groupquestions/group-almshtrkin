$lines = Get-Content -Path "C:\Users\original\.gemini\antigravity-ide\brain\c797048b-6dc2-4e42-8b54-1ee2125635b6\.system_generated\logs\transcript.jsonl" -Encoding utf8
foreach ($line in $lines) {
    if ($line -like '*"step_index":58,*') {
        $json = $line | ConvertFrom-Json
        $content = $json.tool_calls[0].args.ReplacementContent
        $clean = $content | ConvertFrom-Json
        $clean | Out-File -FilePath "clean_science11.js" -Encoding utf8
        break
    }
}

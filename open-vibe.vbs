
Set WshShell = CreateObject("WScript.Shell")
Set FSO = CreateObject("Scripting.FileSystemObject")

' Directory in cui si trova questo script
projectPath = FSO.GetParentFolderName(WScript.ScriptFullName)

' Imposta la directory di lavoro
WshShell.CurrentDirectory = projectPath

' Avvia Vibe
WshShell.Run "cmd.exe /c vibe --agent itineraries", 1, False

Set FSO = Nothing
Set WshShell = Nothing

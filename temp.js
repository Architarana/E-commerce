import { execSync } from 'child_process';

const response = execSync('powershell.exe -Command \"echo test\"')
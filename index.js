import { $ } from 'bun';
import { select } from '@inquirer/prompts';

async function get_scripts() {
    try {
        const res = await fetch(
            'https://api.github.com/repos/christ-pher/sh/git/trees/main?recursive=1',
            {
                headers: {
                    'Accept': 'application/vnd.github+json',
                    'X-GitHub-Api-Version': '2022-11-28'
                }
            }
        );

        const data = await res.json();

        let scripts = [];
        for (const entry of data.tree) {
            if (entry.type == 'blob' && entry.path.includes('scripts/')) {
                scripts.push(entry.path.replace('scripts/', ''));
            }
        }

        await prompt(scripts);
    } catch (e) {
        console.log('[ERROR] Failed to fetch script library');
    }
}

async function prompt(scripts) {
    try {
        const answer = await select({
            message: 'Select a script to run\n',
            choices: scripts.map((currVal) => {
                return { name: currVal, value: currVal }
            })
        });
        await exec_script(answer);

    } catch (e) { }
}

async function exec_script(script) {
    try {
        await $`curl -sL https://christ-pher.github.io/sh/scripts/${script} | bash`;
    } catch (e) {
        console.log('[ERROR] Executing script');
    }
}

await get_scripts();
// console.log(answer)

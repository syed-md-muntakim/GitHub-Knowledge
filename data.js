/* Content for GitHub Knowledge. Edit this file to add sections/commands.
   Section fields: id, title, note, cmds, extra (optional), images (optional: [{src, alt}])
   cmds items: ["command", "comment"]  -> command with green # comment
               "# text"                -> green comment-only line                      */

const HEADER_LINKS = {
  logo:  "https://github.com/syed-md-muntakim/GitHub-Knowledge"       // GitHub logo
  //, title: "https://syed-md-muntakim.github.io/GitHub-Knowledge/"       // "GitHub Knowledge" text
};

const SECTIONS = [
{ id:"intro", title:"Git and GitHub: Introduction",
  note:"Git is a tool on your computer that tracks changes to your code. GitHub is a website that hosts Git repositories online for backup, sharing and teamwork. Git works without GitHub, but GitHub needs Git.",
  cmds:[ "# Your computer (Git)  <-- push / pull -->  GitHub (online)" ]},
{ id:"setup", title:"Setup Git and GitHub",
  note:["Install Git from", [{label:"git-scm", url:"https://git-scm.com"}], "then create a free account at", [{label:"GitHub", url:"https://github.com"}],"."],
  cmds:[
   "# Open a terminal (Mac/Linux) or Git Bash (Windows) and run the following commands:",
   ["git --version","Checks that Git is installed."],
   ['git config --global user.name "Your Name"',"Sets your name for commits."],
   ['git config --global user.email "000-you@users.noreply.github.com"',"Sets your Private Email from Github:Settings."],
   ["git config --list","Shows your current Git settings."],
   "# Optional: connect with SSH",
   ['ssh-keygen -t ed25519 -C "you@example.com"',"Creates an SSH key pair."],
   ["ssh -T git@github.com","Tests the connection to GitHub."],
   "Optional: Add the contents of the .pub file to GitHub: Settings → SSH and GPG keys → New SSH key."],
  extra:[
    ["Get your private Git Email to GitHub: Settings → Emails → (Tick Keep my email addresses private)."]], 
  images:[{src:"images/Settings-Email.png", alt:"GitHub Private Email"}]},
{ id:"basic", title:"1. Basic Git commands", cmds:[
 ["git --version","Checks installed Git version."],
 ["git status","Shows current branch and file changes."],
 ["git init","Initializes a new Git repository."],
 ["git clone URL","Downloads a GitHub repository to your computer."],
 ["git log","Shows commit history."],
 ["git log --oneline","Shows compact commit history."],
 ["git diff","Shows changes that haven't been staged."],
 ["git diff --staged","Shows staged changes."],
 ["git help","Opens Git help documentation."]]},
{ id:"branch", title:"2. Branch commands", note:"These are especially important when working with multiple team members.", cmds:[
 ["git branch","Lists local branches."],
 ["git branch -a","Lists local and remote-tracking branches."],
 ["git branch -r","Lists remote-tracking branches."],
 ["git branch BranchName","Creates a new branch."],
 ["git checkout BranchName","Switches to another branch."],
 ["git switch BranchName","Switches branches (modern alternative)."],
 ["git checkout -b BranchName","Creates and switches to a new branch."],
 ["git switch -c BranchName","Creates and switches to a new branch."],
 ["git branch -d BranchName","Deletes a local branch."],
 ["git branch -D BranchName","Force-deletes a local branch."],
 ["git branch -m NewName","Renames the current branch."]]},
{ id:"add-commit", title:"3. Git add and commit commands", note:"These commands save your code changes into Git's history.", cmds:[
 ["git add .","Stages all changes in the current directory."],
 ["git add filename","Stages a specific file."],
 ["git add -A","Stages all changes, including deletions."],
 ['git commit -m "message"',"Creates a commit with a message."],
 ["git commit --amend","Modifies the most recent commit."],
 ['git commit --amend -m "message"',"Changes the latest commit message."],
 ["git reset filename","Removes a file from staging without deleting it."],
 ["git restore filename","Discards unstaged changes to a file."],
 ["git restore --staged filename","Unstages a file but keeps its changes."]]},
{ id:"push-pull", title:"4. GitHub push and pull commands", note:"These commands synchronize your local repository with GitHub.", cmds:[
 ["git remote -v","Shows connected GitHub repositories."],
 ["git remote add origin URL","Connects a GitHub repository."],
 ["git fetch origin","Downloads remote updates without merging them."],
 ["git pull origin main","Downloads and integrates updates from main."],
 ["git push origin main","Uploads local main commits to GitHub."],
 ["git push -u origin BranchName","Pushes a branch and sets its upstream."],
 ["git push","Pushes to the configured upstream branch."],
 ["git push --all origin","Pushes all local branches to origin."],
 ["git push origin --delete BranchName","Deletes a remote branch."]]},
{ id:"merge", title:"5. Merge commands", note:"Merge branches and smartly detect conflicts.", cmds:[
 ["git merge BranchName","Merges another branch into the current branch."],
 ["git merge origin/BranchName","Merges a remote-tracking branch into the current branch."],
 ["git merge --no-ff BranchName","Forces a merge commit instead of fast-forwarding."],
 ["git merge --no-commit BranchName","Performs a merge but pauses before committing."],
 ["git merge --abort","Cancels an unfinished merge."],
 ["git merge --continue","Continues a merge after resolving conflicts."],
 ['git merge Branch_name -m "Commit message"',"Merges another branch into the current branch with commit message."]]},
{ id:"undo", title:"6. Undo and reset commands", note:"Be careful with these commands because some can permanently discard work.", cmds:[
 ["git restore filename","Discards unstaged changes in a file."],
 ["git reset --soft HEAD~1","Removes the latest commit but keeps changes staged."],
 ["git reset --mixed HEAD~1","Removes the latest commit but keeps changes unstaged."],
 ["git reset --hard HEAD~1","Removes the latest commit and discards its changes."],
 ["git revert COMMIT_ID","Creates a new commit that reverses an earlier commit."],
 ["git stash","Temporarily saves uncommitted changes."],
 ["git stash pop","Restores the most recently stashed changes."],
 ["git stash list","Lists saved stashes."],
 ["git stash apply","Restores a stash without deleting it."]],
 warn:"Important: For shared branches such as main, prefer git revert over resetting and force-pushing."},
{ id:"remote-sync", title:"7. Remote branch and synchronization commands", cmds:[
 ["git fetch","Downloads updates from remotes."],
 ["git fetch --all","Fetches updates from all remotes."],
 ["git branch -vv","Shows local branches and their upstream status."],
 ["git remote show origin","Shows remote branch tracking information."],
 ["git ls-remote origin","Lists branches and references on GitHub."],
 ["git pull --rebase origin main","Updates main using rebase instead of a merge commit."],
 ["git cherry-pick COMMIT_ID","Applies a specific commit to the current branch."]]},
{ id:"history", title:"8. Commit history and content compare", cmds:[
 ["git log","Shows commit history."],
 ["git log --oneline","Shows compact commit history."],
 ["git diff","Shows changes that haven't been staged."],
 ["git diff --staged","Shows staged changes."],
 ["git log --oneline --all --graph","Visualize branch and commit history."],
 ["git log main..origin/BranchName --oneline","See commits on the remote branch not in main."],
 ["git log origin/BranchName..main --oneline","See commits on main not in the remote branch."],
 ["git diff main origin/BranchName","Compare the contents of two branches."],
 ["git merge-base main origin/BranchName","Find their common ancestor commit."]]},
{ id:"conflicts", title:"9. Handling merge conflicts", help:true,
 note:"Sometimes two people modify the same lines of code. Git may not know which version to keep.", cmds:[
 ["git status","Identifies conflicted files."],
 ["git diff","Shows conflicting changes."],
 ["git add .","Marks resolved files as staged."],
 ["git commit","Completes the merge commit."],
 ["git merge --abort","Cancels the merge."]],
 extra:["In VS Code, you may see:",
  "Accept Current Change — keeps your current branch's code.",
  "Accept Incoming Change — keeps the merged branch's code.",
  "Accept Both Changes — keeps both versions.",
  "Compare Changes — compares both versions."]},
{ id:"remove", title:"10. Remove files and folders",
  cmds:[
   ["git rm filename","Deletes a file and stages the deletion."],
   ["git rm -r directory_name","Deletes a folder and stages the deletion."],
   ["git rm -r -n directory_name","Preview what would be deleted."],
   ["git rm -r --cached directory_name","Removes from Git only, keeps local copy."]]},

{ id:"remove", title:"11. Delete/Remove file and whole directory from path and push to main",
  cmds:[
   ["cd <path>","Change directory to the folder where the file or directory is located."],
   ["git rm filename","Deletes a file."],
   ["git rm -r directory_name","Deletes a whole directory with all its contents."],
   ['git commit -m "Remove obsolete files and folders"',"Creates a commit with a message."],
   ["git push origin main","Uploads the deletion to GitHub."]]},

{ id:"main-flow", title:"12. Repo cloning and updating main branch workflow", note:"Update, add, work directly on main branch.", cmds:[
 ["git clone URL","Downloads a GitHub repository to your computer."],
 ["cd <press tab>","to Change directory to repo folder, if it doesn't come on first press, keep pressing tab"],
 ["git status","Shows current branch and file changes."],
 ["git fetch origin","Downloads remote updates without merging them."],
 ["git branch","check branch status, Default branch is always main."],
 ["git pull origin main","Downloads and integrates updates from main."],
 ["git status","Shows current branch and file change"],
 "# Copy-paste folders & files / Create folder & files",
 ["git status","Shows current branch and are new files ready to be added."],
 ["git add .","add all updated files"],
 ['git commit -m "Commit Message"',"Creates a commit with a message."],
 ["git push origin main","Uploads local main commits to GitHub"]]},
{ id:"branch-flow", title:"13. Repo cloning and updating an active/new branch workflow", note:"Update, add, work on a created/new branch.", cmds:[
 ["git clone URL","Downloads a GitHub repository to your computer."],
 ["cd <press tab>","to Change directory to repo folder, if it doesn't come on first press, keep pressing tab"],
 ["git status","Shows current branch and file changes."],
 ["git fetch origin","Downloads remote updates without merging them."],
 ["git branch BranchName","Creates a new branch; if not created manually before."],
 ["git checkout BranchName","Switches to another branch."],
 ["git branch","check branch status, *BranchName should declare current branch."],
 ["git pull origin BranchName","Downloads and integrates updates from BranchName; if was created or updated before."],
 ["git status","Shows current branch and file change"],
 "# Copy-paste folders & files / Create folder & files",
 ["git status","Shows current branch and are new files ready to be added."],
 ["git add .","add all updated files"],
 ['git commit -m "Commit Message"',"Creates a commit with a message."],
 ["git push origin BranchName","Uploads local Branch commits to GitHub"]]},
{ id:"merge-flow", title:"14. Repo cloning and merging branches with main branch workflow", note:"merge existing branches to main.", cmds:[
 ["git clone URL","Downloads a GitHub repository to your computer."],
 ["cd <press tab>","to Change directory to repo folder, if it doesn't come on first press, keep pressing tab"],
 ["git status","Shows current branch and file changes."],
 ["git fetch origin","Downloads remote updates without merging them."],
 ["git checkout main","switch or change branch to main branch"],
 ["git pull origin main","pull all the updated/latest data of main branch"],
 ['git merge <branch_name> -m "Merge <branch_name> into main"',"merge branch to main branch"],
 ["git push origin main","push updated/merged main branch into GitHub repo"]]}
];

/* Right sidebar. Use {section:"id"} to scroll, or {url:"https://..."} to open a link. */
const HELP = [
 { label:"Git_Help", url:"https://git-scm.com/docs" },
 { label:"GitHub_Help", url:"https://help.github.com/" },
 { label:"Handling merge conflicts", section:"conflicts" }
];

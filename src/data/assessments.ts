import type { PracticeScenario, QuizQuestion, VirtualSystemState } from '../types/course';
import { getNodeAtPath } from '../lib/virtualFs';

export const PRACTICE_SCENARIOS: PracticeScenario[] = [
  {
    id: 'lab-1',
    number: 1,
    title: 'Create a Project Directory and Organize Files',
    chapterRef: 2,
    difficulty: 'Beginner',
    objective: 'Create a folder named "semester_lab" inside /home/student and create an empty file "readme.txt" inside it.',
    story: 'You are starting a new lab assignment. Keep your home folder tidy by setting up a dedicated project directory and documentation file.',
    hints: ['Run: mkdir -p semester_lab', 'Then: touch semester_lab/readme.txt'],
    suggestedCommands: ['mkdir -p semester_lab', 'touch semester_lab/readme.txt', 'ls -l semester_lab'],
    verifyLabel: 'Verify folder & file exist',
    verify: (state: VirtualSystemState) => {
      const dir = getNodeAtPath(state.root, '/home/student/semester_lab');
      const file = getNodeAtPath(state.root, '/home/student/semester_lab/readme.txt');
      if (dir?.type === 'dir' && file?.type === 'file') {
        return { passed: true, message: 'Verified: /home/student/semester_lab/readme.txt exists!' };
      }
      return { passed: false, message: 'Not yet — create folder "semester_lab" and file "readme.txt" inside /home/student.' };
    },
  },
  {
    id: 'lab-2',
    number: 2,
    title: 'Find a Particular File in a Directory',
    chapterRef: 7,
    difficulty: 'Beginner',
    objective: 'Use the find command to locate all .tmp files inside the current home directory.',
    story: 'Before turning in your assignment folder, search recursively for temporary files that should be reviewed or cleaned up.',
    hints: ['Run: find . -name "*.tmp"'],
    suggestedCommands: ['find . -name "*.tmp"', 'find . -name "*.txt"'],
    verifyLabel: 'Verify find command executed',
    verify: (state: VirtualSystemState) => {
      const ok = state.history.some((h) => h.includes('find') && h.includes('.tmp'));
      return ok
        ? { passed: true, message: 'Verified: find searched recursively for .tmp files.' }
        : { passed: false, message: 'Run a find command searching for "*.tmp" files.' };
    },
  },
  {
    id: 'lab-3',
    number: 3,
    title: 'Search for ERROR Messages in a Log File',
    chapterRef: 7,
    difficulty: 'Beginner',
    objective: 'Search log.txt for ERROR entries (and optionally count them or show line numbers).',
    story: 'An application crashed during testing. Extract the ERROR entries from log.txt quickly using grep.',
    hints: ['Run: grep ERROR log.txt', 'Bonus: grep -n ERROR log.txt or grep ERROR log.txt | wc -l'],
    suggestedCommands: ['grep -n ERROR log.txt', 'grep ERROR log.txt | wc -l'],
    verifyLabel: 'Verify grep ERROR search',
    verify: (state: VirtualSystemState) => {
      const ok = state.history.some((h) => h.includes('grep') && h.toLowerCase().includes('error') && h.includes('log.txt'));
      return ok
        ? { passed: true, message: 'Verified: Extracted ERROR messages from log.txt!' }
        : { passed: false, message: 'Use grep to search for ERROR in log.txt.' };
    },
  },
  {
    id: 'lab-4',
    number: 4,
    title: 'Identify Disk Space Consumption',
    chapterRef: 5,
    difficulty: 'Beginner',
    objective: 'Check overall partition free space with df -h and inspect folder sizes with du -sh or --max-depth=1.',
    story: 'A teammate warns that the lab server disk is filling up. Diagnose both partition capacity and directory size.',
    hints: ['Run: df -h', 'Run: du -h --max-depth=1'],
    suggestedCommands: ['df -h', 'du -h --max-depth=1'],
    verifyLabel: 'Verify df & du executed',
    verify: (state: VirtualSystemState) => {
      const hasDf = state.history.some((h) => h.startsWith('df'));
      const hasDu = state.history.some((h) => h.startsWith('du'));
      return hasDf && hasDu
        ? { passed: true, message: 'Verified: Checked both partition space (df) and folder usage (du).' }
        : { passed: false, message: 'Run both "df -h" and "du -h --max-depth=1" (or du -sh).' };
    },
  },
  {
    id: 'lab-5',
    number: 5,
    title: 'Change File Permissions',
    chapterRef: 6,
    difficulty: 'Beginner',
    objective: 'Make greet.sh executable with permissions 755 (rwxr-xr-x) using chmod.',
    story: 'You just wrote greet.sh but cannot run ./greet.sh because it lacks execute permission.',
    hints: ['Run: chmod 755 greet.sh', 'Verify with: ls -l greet.sh'],
    suggestedCommands: ['chmod 755 greet.sh', 'ls -l greet.sh'],
    verifyLabel: 'Verify greet.sh is 755',
    verify: (state: VirtualSystemState) => {
      const node = getNodeAtPath(state.root, '/home/student/greet.sh');
      return node?.permissions === 'rwxr-xr-x'
        ? { passed: true, message: 'Verified: greet.sh permissions updated to rwxr-xr-x (755)!' }
        : { passed: false, message: `Current greet.sh perms: ${node?.permissions ?? 'missing'}. Run "chmod 755 greet.sh".` };
    },
  },
  {
    id: 'lab-6',
    number: 6,
    title: 'Monitor Running Processes',
    chapterRef: 4,
    difficulty: 'Intermediate',
    objective: 'Inspect all running processes using ps aux (or top) and identify active Python tasks.',
    story: 'Your workstation feels sluggish. List all running processes and inspect resource usage.',
    hints: ['Run: ps aux', 'Run: ps aux | grep python'],
    suggestedCommands: ['ps aux', 'ps aux | grep python', 'top'],
    verifyLabel: 'Verify process monitoring',
    verify: (state: VirtualSystemState) => {
      const ok = state.history.some((h) => h.includes('ps aux') || h.includes('ps -aux') || h.trim() === 'top');
      return ok
        ? { passed: true, message: 'Verified: Active processes monitored successfully.' }
        : { passed: false, message: 'Run "ps aux" (or "top") to inspect running processes.' };
    },
  },
  {
    id: 'lab-7',
    number: 7,
    title: 'Compress a Project Directory',
    chapterRef: 5,
    difficulty: 'Intermediate',
    objective: 'Archive and compress the "projects" folder into "projects.tar.gz" (or "projects.zip").',
    story: 'Package your engineering project directory neatly before uploading it for grading.',
    hints: ['Run: tar -czvf projects.tar.gz projects', 'Or: zip -r projects.zip projects'],
    suggestedCommands: ['tar -czvf projects.tar.gz projects', 'ls -lh'],
    verifyLabel: 'Verify archive exists',
    verify: (state: VirtualSystemState) => {
      const tarNode = getNodeAtPath(state.root, '/home/student/projects.tar.gz');
      const zipNode = getNodeAtPath(state.root, '/home/student/projects.zip');
      return tarNode || zipNode
        ? { passed: true, message: `Verified: Archive created (${tarNode ? 'projects.tar.gz' : 'projects.zip'})!` }
        : { passed: false, message: 'Run "tar -czvf projects.tar.gz projects" (or zip -r projects.zip projects).' };
    },
  },
  {
    id: 'lab-8',
    number: 8,
    title: 'Transfer a File to a Remote Machine',
    chapterRef: 8,
    difficulty: 'Intermediate',
    objective: 'Simulate securely copying test.py to remote host ubuntu@192.168.1.5:/home/ubuntu/ using scp.',
    story: 'Deploy your Python collector script from your laptop to the department’s remote Ubuntu server over SSH.',
    hints: ['Run: scp test.py ubuntu@192.168.1.5:/home/ubuntu/'],
    suggestedCommands: ['scp test.py ubuntu@192.168.1.5:/home/ubuntu/'],
    verifyLabel: 'Verify SCP transfer',
    verify: (state: VirtualSystemState) => {
      const ok = state.history.some((h) => h.startsWith('scp ') && h.includes('@') && h.includes(':'));
      return ok
        ? { passed: true, message: 'Verified: Simulated secure file copy over SSH completed!' }
        : { passed: false, message: 'Use scp with user@ip:/path/ syntax.' };
    },
  },
  {
    id: 'lab-9',
    number: 9,
    title: 'Run a Shell Script with Arguments',
    chapterRef: 10,
    difficulty: 'Intermediate',
    objective: 'Execute greet.sh passing your name and role as $1 and $2 (e.g., ./greet.sh Gowtham DataEngineer).',
    story: 'Verify that greet.sh is executable and passes positional arguments properly.',
    hints: ['First make sure you ran: chmod +x greet.sh', 'Then run: ./greet.sh Gowtham DataEngineer'],
    suggestedCommands: ['chmod +x greet.sh', './greet.sh Gowtham DataEngineer'],
    verifyLabel: 'Verify script ran with args',
    verify: (state: VirtualSystemState) => {
      const ok = state.history.some((h) => (h.includes('./greet.sh ') || h.includes('bash greet.sh ')) && h.trim().split(/\s+/).length >= 3);
      return ok
        ? { passed: true, message: 'Verified: Executed greet.sh with positional arguments!' }
        : { passed: false, message: 'Run "./greet.sh YourName YourRole" (make sure chmod +x greet.sh is set).' };
    },
  },
  {
    id: 'lab-10',
    number: 10,
    title: 'Verify Automated Cron Backup',
    chapterRef: 11,
    difficulty: 'Intermediate',
    objective: 'Inspect existing scheduled jobs using crontab -l (or add a new job with crontab -e).',
    story: 'Confirm that your nightly 2:00 AM backup task is registered with cron.',
    hints: ['Run: crontab -l', 'Optional: run crontab -e to open the schedule editor'],
    suggestedCommands: ['crontab -l', 'crontab -e'],
    verifyLabel: 'Verify crontab checked',
    verify: (state: VirtualSystemState) => {
      const ok = state.history.some((h) => h.includes('crontab -l') || h.includes('crontab -e'));
      return ok
        ? { passed: true, message: 'Verified: Checked active cron schedule!' }
        : { passed: false, message: 'Run "crontab -l" to inspect scheduled jobs.' };
    },
  },
];

export const FINAL_ASSESSMENT_QUESTIONS: QuizQuestion[] = [
  { id: 'fa-1', chapterId: 1, type: 'mcq', question: 'What is "Linux" strictly referring to?', options: ['A complete desktop OS with office apps', 'The operating system kernel only', 'A Windows virtualizer', 'A paid commercial server license'], correctAnswer: 'The operating system kernel only', explanation: 'Linux itself is the kernel; distros like Ubuntu pair it with GNU tools, Bash, and a package manager.' },
  { id: 'fa-2', chapterId: 1, type: 'mcq', question: 'Who created Linux in 1991?', options: ['Ken Thompson', 'Dennis Ritchie', 'Linus Torvalds', 'Bill Gates'], correctAnswer: 'Linus Torvalds', explanation: 'Linus Torvalds released the first Linux kernel in 1991 under the open-source GNU GPL.' },
  { id: 'fa-3', chapterId: 1, type: 'mcq', question: 'Which distribution is widely used for cybersecurity and penetration testing?', options: ['Ubuntu', 'Kali Linux', 'Fedora', 'Debian'], correctAnswer: 'Kali Linux', explanation: 'Kali Linux comes preloaded with security auditing and penetration testing tools.' },
  { id: 'fa-4', chapterId: 2, type: 'mcq', question: 'Which command prints your current working directory?', options: ['cwd', 'pwd', 'dir', 'ls -p'], correctAnswer: 'pwd', explanation: 'pwd stands for Print Working Directory.' },
  { id: 'fa-5', chapterId: 2, type: 'mcq', question: 'Which command creates nested directories "a/b/c" in one command?', options: ['mkdir a/b/c', 'mkdir -p a/b/c', 'touch -p a/b/c', 'cd -p a/b/c'], correctAnswer: 'mkdir -p a/b/c', explanation: 'The -p flag instructs mkdir to create missing parent folders automatically.' },
  { id: 'fa-6', chapterId: 2, type: 'identify-error', question: 'Which GNU ls flag actually sorts files by SIZE (not time)?', options: ['-t', '-S', '-a', '-l'], correctAnswer: '-S', explanation: '-S sorts by file size; -t sorts by modification time. Combine with -r (ls -lSr) for smallest first.' },
  { id: 'fa-7', chapterId: 2, type: 'mcq', question: 'How are hidden files named in Linux?', options: ['Ending in .hid', 'Starting with a dot (.)', 'In all uppercase', 'Inside /tmp only'], correctAnswer: 'Starting with a dot (.)', explanation: 'Hidden dotfiles like .bashrc begin with a dot and require ls -a to appear.' },
  { id: 'fa-8', chapterId: 3, type: 'mcq', question: 'Which command displays the kernel version and system architecture?', options: ['whoami', 'uname -a', 'users', 'pwd'], correctAnswer: 'uname -a', explanation: 'uname -a prints complete kernel and machine architecture information.' },
  { id: 'fa-9', chapterId: 3, type: 'mcq', question: 'Which command prints numeric UID, GID, and group memberships?', options: ['id', 'who', 'hostname', 'users'], correctAnswer: 'id', explanation: 'id reveals UID, GID, and every group assigned to your user.' },
  { id: 'fa-10', chapterId: 4, type: 'mcq', question: 'In "top", which key combination sorts processes by CPU usage?', options: ['Shift + M', 'Shift + P', 'Ctrl + C', 'Shift + C'], correctAnswer: 'Shift + P', explanation: 'Shift+P sorts by CPU; Shift+M sorts by memory; q quits top.' },
  { id: 'fa-11', chapterId: 4, type: 'mcq', question: 'What does "kill -9 PID" send to a process?', options: ['A polite pause', 'Forceful SIGKILL termination', 'A restart signal', 'Low priority'], correctAnswer: 'Forceful SIGKILL termination', explanation: 'Signal 9 (SIGKILL) terminates a process immediately and cannot be ignored.' },
  { id: 'fa-12', chapterId: 4, type: 'fill-blank', question: 'By default, output of "nohup python job.py &" is saved in __________.', correctAnswer: 'nohup.out', acceptableAnswers: ['nohup.out'], explanation: 'nohup redirects stdout/stderr into nohup.out.' },
  { id: 'fa-13', chapterId: 5, type: 'mcq', question: 'Which command shows free disk space across mounted partitions in GB/MB?', options: ['du -sh', 'df -h', 'ls -lh', 'free -h'], correctAnswer: 'df -h', explanation: 'df -h reports filesystem partition usage; du measures folder sizes.' },
  { id: 'fa-14', chapterId: 5, type: 'mcq', question: 'Which command extracts a compressed .tar.gz archive?', options: ['tar -czvf app.tar.gz', 'tar -xzvf app.tar.gz', 'zip -r app.tar.gz', 'df -x app.tar.gz'], correctAnswer: 'tar -xzvf app.tar.gz', explanation: '-x extracts, -z handles gzip, -v is verbose, -f specifies the filename.' },
  { id: 'fa-15', chapterId: 6, type: 'mcq', question: 'Calculate the octal value for "rwxr-xr-x".', options: ['644', '755', '777', '555'], correctAnswer: '755', explanation: 'rwx=4+2+1=7, r-x=4+1=5, r-x=4+1=5 → 755.' },
  { id: 'fa-16', chapterId: 6, type: 'mcq', question: 'Which link breaks if the original target file is deleted?', options: ['Hard link (ln)', 'Soft / symbolic link (ln -s)', 'Both break', 'Neither breaks'], correctAnswer: 'Soft / symbolic link (ln -s)', explanation: 'Symbolic links store the path string; hard links share the inode directly and survive.' },
  { id: 'fa-17', chapterId: 6, type: 'mcq', question: 'What does a leading "d" in "drwxr-xr-x" mean?', options: ['Deleted file', 'Device', 'Directory', 'Data file'], correctAnswer: 'Directory', explanation: 'First char of ls -l: d=directory, -=file, l=symlink, c=char device, b=block device.' },
  { id: 'fa-18', chapterId: 7, type: 'mcq', question: 'Which grep flag performs a case-insensitive search?', options: ['-v', '-i', '-n', '-r'], correctAnswer: '-i', explanation: '-i ignores case so "error", "Error", and "ERROR" all match.' },
  { id: 'fa-19', chapterId: 7, type: 'mcq', question: 'In awk, which variable refers to the SECOND column of a line?', options: ['$0', '$1', '$2', '$#'], correctAnswer: '$2', explanation: '$0 is the whole line, $1 is column 1, $2 is column 2.' },
  { id: 'fa-20', chapterId: 8, type: 'mcq', question: 'Which default port does SSH use?', options: ['21', '22', '80', '8080'], correctAnswer: '22', explanation: 'SSH and SCP operate over encrypted TCP port 22 by default.' },
  { id: 'fa-21', chapterId: 8, type: 'mcq', question: 'Which Windows GUI tool provides drag-and-drop file transfer over SSH?', options: ['WinSCP', 'Notepad', 'Task Scheduler', 'PuTTYgen'], correctAnswer: 'WinSCP', explanation: 'WinSCP provides a dual-pane GUI over SSH/SFTP; PuTTY provides the SSH terminal.' },
  { id: 'fa-22', chapterId: 9, type: 'mcq', question: 'Which apt-get command removes a package AND deletes its configuration files?', options: ['remove', 'purge', 'clean', 'update'], correctAnswer: 'purge', explanation: 'purge removes both package files and configuration files.' },
  { id: 'fa-23', chapterId: 10, type: 'mcq', question: 'Inside a Bash script, what does "$#" represent?', options: ['Script filename', 'Total number of arguments passed', 'First argument', 'Exit status'], correctAnswer: 'Total number of arguments passed', explanation: '$# holds the argument count; $0 is the script name.' },
  { id: 'fa-24', chapterId: 11, type: 'mcq', question: 'Which cron expression runs a script every day at 2:00 AM?', options: ['2 0 * * *', '0 2 * * *', '* 2 * * *', '0 * 2 * *'], correctAnswer: '0 2 * * *', explanation: 'Format is: minute hour day-of-month month day-of-week → 0 2 * * *.' },
  { id: 'fa-25', chapterId: 12, type: 'mcq', question: 'Which redirection operator APPENDS output to a file without overwriting existing lines?', options: ['>', '>>', '<', '|'], correctAnswer: '>>', explanation: '>> appends to the end of the target file; > overwrites the file completely.' },
];

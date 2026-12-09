/* faint python code scrolling in the background (columns move up / down) */
(function(){
 const S=[
`import paramiko, time

def run(host, cmd):
    ssh = paramiko.SSHClient()
    ssh.set_missing_host_key_policy(paramiko.AutoAddPolicy())
    ssh.connect(host, username="admin", password=KEY)
    _, out, _ = ssh.exec_command(cmd)
    return out.read().decode()`,
`import subprocess

hosts = ["10.0.0.1", "10.0.0.2", "10.0.0.3"]
for h in hosts:
    r = subprocess.run(["ping", "-c", "1", h], capture_output=True)
    status = "UP" if r.returncode == 0 else "DOWN"
    print(h, status)`,
`from netmiko import ConnectHandler

vlans = {10: "STAFF", 20: "VOICE", 30: "SERVERS"}
cmds = []
for vid, name in vlans.items():
    cmds += ["vlan " + str(vid), "name " + name]
dev.send_config_set(cmds)`,
`import psutil

def health():
    cpu = psutil.cpu_percent(interval=1)
    mem = psutil.virtual_memory().percent
    disk = psutil.disk_usage("/").percent
    if cpu > 85 or mem > 90 or disk > 90:
        alert("server limit crossed")`,
`import re

def parse(output):
    rows = []
    for line in output.splitlines():
        m = re.match(r"(\\S+)\\s+(\\d+\\.\\d+\\.\\d+\\.\\d+)\\s+.*(up|down)", line)
        if m:
            rows.append(m.groups())
    return rows`,
`import socket

def port_open(ip, port, timeout=2):
    s = socket.socket()
    s.settimeout(timeout)
    try:
        s.connect((ip, port))
        return True
    except OSError:
        return False
    finally:
        s.close()`,
`import json, requests

def get_devices(token):
    url = "https://noc.local/api/devices"
    r = requests.get(url, headers={"Authorization": token})
    r.raise_for_status()
    return json.loads(r.text)["devices"]`,
`from datetime import datetime

def backup_name(host):
    stamp = datetime.now().strftime("%Y%m%d-%H%M")
    return "backup/" + host + "_" + stamp + ".cfg"

with open(backup_name(ip), "w") as f:
    f.write(dev.send_command("show running-config"))`
 ];
 const box=document.createElement('div');box.id='pybg';box.setAttribute('aria-hidden','true');
 for(let c=0;c<4;c++){
  const col=document.createElement('div');col.className='pyc';
  const rot=S.slice((c*2)%S.length).concat(S.slice(0,(c*2)%S.length));
  const body=hl(rot.join('\n\n'));
  const pre=document.createElement('pre');
  pre.innerHTML=body+'\n\n'+body;
  pre.style.animationDuration=(110+c*28)+'s';
  if(c%2)pre.style.animationDirection='reverse';
  col.append(pre);box.append(col);
 }
 document.body.prepend(box);
})();

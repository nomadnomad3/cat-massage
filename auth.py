import pexpect
import sys
import time

print("Starting gh auth login...")
try:
    # ghコマンドを実行 (Webブラウザ認証、HTTPSプロトコル、github.com)
    child = pexpect.spawn('gh auth login -w -p https -h github.com', encoding='utf-8')
    child.logfile_read = sys.stdout

    # Gitクレデンシャルのプロンプトを待つ
    index = child.expect(['Authenticate Git with your GitHub credentials', pexpect.EOF, pexpect.TIMEOUT], timeout=10)
    if index == 0:
        child.sendline('y')
        
    # ワンタイムコードの表示を待つ
    # "First copy your one-time code: XXXX-XXXX" または "First copy your one-time code: \x1b[0;1;39mXXXX-XXXX\x1b[0m" のようなエスケープシーケンスを含む場合がある
    child.expect('one-time code: ', timeout=10)
    
    # ユーザーがブラウザで認証を終えるまで待つ（EOFを待つ）
    print("\n\n=== ブラウザが開きます。表示されたワンタイムコードを入力して認証してください ===")
    child.expect(pexpect.EOF, timeout=300)
    print("\n認証が完了しました。")
except Exception as e:
    print(f"Error: {e}")

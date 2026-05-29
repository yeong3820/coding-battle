// Rocky Build Server — 문제 데이터베이스 (난이도별 10개씩)
// 사용처: battle / practice / room 설정에서 랜덤 출제
// const problems = { 쉬움: [...], 보통: [...], 어려움: [...] };

const problems = {
  '쉬움': [
    {
      id: 'E01',
      title: 'A+B',
      desc: '두 정수 A와 B를 입력받은 다음, A+B를 출력하는 프로그램을 작성하시오.',
      inputExample: '1 2',
      outputExample: '3',
      solutionJAVA: `import java.util.Scanner;
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        int b = sc.nextInt();
        System.out.println(a + b);
    }
}`
    },
    {
      id: 'E02',
      title: '별 찍기 - 1',
      desc: '첫째 줄에는 별 1개, 둘째 줄에는 별 2개, N번째 줄에는 별 N개를 찍는 문제를 만들어 보세요.',
      inputExample: '5',
      outputExample: '*\n**\n***\n****\n*****',
      solutionJAVA: `import java.util.Scanner;
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        for (int i = 1; i <= n; i++) {
            for (int j = 0; j < i; j++) System.out.print("*");
            System.out.println();
        }
    }
}`
    },
    {
      id: 'E03',
      title: '구구단',
      desc: 'N을 입력받은 뒤, 구구단 N단을 출력하는 프로그램을 작성하시오.',
      inputExample: '2',
      outputExample: '2 * 1 = 2\n2 * 2 = 4\n...\n2 * 9 = 18',
      solutionJAVA: `import java.util.Scanner;
public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        for (int i = 1; i <= 9; i++)
            System.out.println(n + " * " + i + " = " + n * i);
    }
}`
    },
    {
      id: 'E04',
      title: '최댓값',
      desc: '9개의 서로 다른 자연수가 주어질 때, 이들 중 최댓값을 찾고 그 최댓값이 몇 번째 수인지를 구하는 프로그램을 작성하시오.',
      inputExample: '3\n29\n38\n12\n57\n74\n40\n85\n61',
      outputExample: '85\n8',
      solutionJAVA: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int max = 0, idx = 0;
        for (int i = 1; i <= 9; i++) {
            int n = sc.nextInt();
            if (n > max) {
                max = n;
                idx = i;
            }
        }
        System.out.println(max);
        System.out.println(idx);
    }
}`
    },
    {
      id: 'E05',
      title: 'OX퀴즈',
      desc: 'OX퀴즈의 결과가 주어졌을 때, 점수를 구하는 프로그램을 작성하시오. 연속으로 맞추면 가산점이 붙습니다.',
      inputExample: 'OOXXOXXOOO',
      outputExample: '10',
      solutionJAVA: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();
        int score = 0, combo = 0;
        for (char c : s.toCharArray()) {
            if (c == 'O') {
                combo++;
                score += combo;
            } else {
                combo = 0;
            }
        }
        System.out.println(score);
    }
}`
    },
    {
      id: 'E06',
      title: '평균은 넘겠지',
      desc: '학생들의 점수가 주어졌을 때, 평균을 넘는 학생의 비율을 반올림하여 소수점 셋째 자리까지 출력하시오.',
      inputExample: '5\n50 50 70 80 100',
      outputExample: '40.000%',
      solutionJAVA: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] scores = new int[n];
        int sum = 0;
        for (int i = 0; i < n; i++) {
            scores[i] = sc.nextInt();
            sum += scores[i];
        }
        double avg = (double) sum / n;
        int cnt = 0;
        for (int s : scores) if (s > avg) cnt++;
        System.out.println(String.format("%.3f%%", 100.0 * cnt / n));
    }
}`
    },
    {
      id: 'E07',
      title: '알파벳 찾기',
      desc: '알파벳 소문자로만 이루어진 단어 S가 주어졌을 때, 각 알파벳이 단어에 포함되어 있는지 아닌지를 구하는 프로그램을 작성하시오.',
      inputExample: 'baekjoon',
      outputExample: '1 0 -1 ...',
      solutionJAVA: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();
        int[] pos = new int[26];
        Arrays.fill(pos, -1);
        for (int i = 0; i < s.length(); i++) {
            int idx = s.charAt(i) - 'a';
            if (pos[idx] == -1) pos[idx] = i;
        }
        for (int p : pos) System.out.print(p + " ");
    }
}`
    },
    {
      id: 'E08',
      title: '문자열 반복',
      desc: '문자열 S를 입력받은 후에, 각 문자를 R번 반복해 새 문자열 P를 만든 후 출력하는 프로그램을 작성하시오.',
      inputExample: '3 ABC',
      outputExample: 'AAABBBCCC',
      solutionJAVA: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int r = sc.nextInt();
        String s = sc.next();
        StringBuilder sb = new StringBuilder();
        for (char c : s.toCharArray())
            for (int i = 0; i < r; i++) sb.append(c);
        System.out.println(sb);
    }
}`
    },
    {
      id: 'E09',
      title: '단어의 개수',
      desc: '영어 대소문자와 공백으로 이루어진 문자열이 주어진다. 이 문자열에는 몇 개의 단어가 있을까?',
      inputExample: 'The Curious Case of Benjamin Button',
      outputExample: '6',
      solutionJAVA: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.nextLine().trim();
        if (s.isEmpty()) { System.out.println(0); return; }
        int cnt = 1;
        for (char c : s.toCharArray()) if (c == ' ') cnt++;
        System.out.println(cnt);
    }
}`
    },
    {
      id: 'E10',
      title: '상수',
      desc: '상근이의 동생 상수는 수학을 잘 하지만 수를 거꾸로 읽는 버릇이 있다. 두 수를 거꾸로 읽어 더 큰 수를 출력하시오.',
      inputExample: '734 893',
      outputExample: '437',
      solutionJAVA: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = Integer.parseInt(new StringBuilder(sc.next()).reverse().toString());
        int b = Integer.parseInt(new StringBuilder(sc.next()).reverse().toString());
        System.out.println(Math.max(a, b));
    }
}`
    }
  ],
  '보통': [
    {
      id: 'M01',
      title: '체스판 다시 칠하기',
      desc: '8x8 체스판을 만드는데, 입력으로 주어지는 MxN 보드를 잘라 8x8로 만들 때 다시 칠해야 하는 정사각형 개수의 최솟값을 구하시오.',
      inputExample: '8 8\nWBWBWBWB\nBWBWBWBW\n...',
      outputExample: '0',
      solutionJAVA: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), m = sc.nextInt();
        sc.nextLine();
        char[][] board = new char[n][m];
        for (int i = 0; i < n; i++) {
            String line = sc.nextLine();
            for (int j = 0; j < m; j++)
                board[i][j] = line.charAt(j);
        }
        int min = 64;
        for (int r = 0; r <= n - 8; r++) {
            for (int c = 0; c <= m - 8; c++) {
                int cntW = 0, cntB = 0;
                for (int i = 0; i < 8; i++) {
                    for (int j = 0; j < 8; j++) {
                        char w = ((i + j) % 2 == 0) ? 'W' : 'B';
                        char b = ((i + j) % 2 == 0) ? 'B' : 'W';
                        if (board[r + i][c + j] != w) cntW++;
                        if (board[r + i][c + j] != b) cntB++;
                    }
                }
                min = Math.min(min, Math.min(cntW, cntB));
            }
        }
        System.out.println(min);
    }
}`
    },
    {
      id: 'M03',
      title: '분해합',
      desc: '어떤 자연수 N이 주어졌을 때, N의 분해합은 N과 N을 이루는 각 자리수의 합이다. N을 입력했을 때 가장 작은 생성자를 구하시오.',
      inputExample: '216',
      outputExample: '198',
      solutionJAVA: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int result = 0;
        for (int i = 1; i < n; i++) {
            int sum = i, temp = i;
            while (temp > 0) {
                sum += temp % 10;
                temp /= 10;
            }
            if (sum == n) { result = i; break; }
        }
        System.out.println(result);
    }
}`
    },
    {
      id: 'M04',
      title: '블랙잭',
      desc: 'N장의 카드 중 3장을 골라 합이 M을 넘지 않으면서 M과 최대한 가깝게 만드는 값을 구하시오.',
      inputExample: '5 21\n5 6 7 8 9',
      outputExample: '21',
      solutionJAVA: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), m = sc.nextInt();
        int[] cards = new int[n];
        for (int i = 0; i < n; i++) cards[i] = sc.nextInt();
        int max = 0;
        for (int i = 0; i < n - 2; i++)
            for (int j = i + 1; j < n - 1; j++)
                for (int k = j + 1; k < n; k++) {
                    int sum = cards[i] + cards[j] + cards[k];
                    if (sum <= m && sum > max) max = sum;
                }
        System.out.println(max);
    }
}`
    },
    {
      id: 'M05',
      title: '스택 수열',
      desc: '1부터 n까지의 수를 스택에 넣었다가 뽑아 늘어놓음으로써, 주어진 수열을 만들 수 있는지 확인하고 연산을 출력하시오.',
      inputExample: '8\n4 3 6 8 7 5 2 1',
      outputExample: '+ + + + - - + + - + + - - - - -',
      solutionJAVA: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] seq = new int[n];
        for (int i = 0; i < n; i++) seq[i] = sc.nextInt();
        Stack<Integer> stack = new Stack<>();
        StringBuilder sb = new StringBuilder();
        int cur = 1;
        for (int x : seq) {
            while (cur <= x) {
                stack.push(cur++);
                sb.append("+\\n");
            }
            if (!stack.isEmpty() && stack.peek() == x) {
                stack.pop();
                sb.append("-\\n");
            } else {
                System.out.println("NO");
                return;
            }
        }
        System.out.print(sb);
    }
}`
    },
    {
      id: 'M06',
      title: '프린터 큐',
      desc: '중요도가 높은 문서를 먼저 인쇄하는 프린터에서, 특정 문서가 몇 번째로 인쇄되는지 알아내시오.',
      inputExample: '1\n4 2\n1 2 3 4',
      outputExample: '2',
      solutionJAVA: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int t = sc.nextInt();
        while (t-- > 0) {
            int n = sc.nextInt(), m = sc.nextInt();
            Queue<int[]> q = new LinkedList<>();
            PriorityQueue<Integer> pq = new PriorityQueue<>(Collections.reverseOrder());
            for (int i = 0; i < n; i++) {
                int p = sc.nextInt();
                q.offer(new int[]{i, p});
                pq.offer(p);
            }
            int cnt = 0;
            while (!q.isEmpty()) {
                int[] cur = q.poll();
                if (cur[1] == pq.peek()) {
                    pq.poll();
                    cnt++;
                    if (cur[0] == m) { System.out.println(cnt); break; }
                } else {
                    q.offer(cur);
                }
            }
        }
    }
}`
    },
    {
      id: 'M07',
      title: '공통 명단',
      desc: '두 개의 명단이 주어질 때, 두 명단에 모두 등장하는 이름을 사전순으로 출력하시오.',
      inputExample: '3 4\nohhenrie\n...',
      outputExample: '2\n...',
      solutionJAVA: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), m = sc.nextInt();
        sc.nextLine();
        Set<String> set = new HashSet<>();
        for (int i = 0; i < n; i++) set.add(sc.nextLine());
        List<String> result = new ArrayList<>();
        for (int i = 0; i < m; i++) {
            String name = sc.nextLine();
            if (set.contains(name)) result.add(name);
        }
        Collections.sort(result);
        System.out.println(result.size());
        for (String s : result) System.out.println(s);
    }
}`
    },
    {
      id: 'M08',
      title: '나이순 정렬',
      desc: '회원들을 나이가 증가하는 순으로, 나이가 같으면 먼저 가입한 사람이 앞에 오는 순서로 정렬하는 프로그램을 작성하시오.',
      inputExample: '3\n21 Junkyu\n21 Dohyun\n20 Sunyoung',
      outputExample: '20 Sunyoung\n21 Junkyu\n21 Dohyun',
      solutionJAVA: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        String[][] arr = new String[n][2];
        for (int i = 0; i < n; i++) {
            arr[i][0] = sc.next();
            arr[i][1] = sc.next();
        }
        Arrays.sort(arr, (a, b) -> Integer.parseInt(a[0]) - Integer.parseInt(b[0]));
        for (String[] p : arr) System.out.println(p[0] + " " + p[1]);
    }
}`
    },
    {
      id: 'M09',
      title: '좌표 정렬하기',
      desc: '2차원 평면 위의 점 N개가 주어진다. 좌표를 x좌표가 증가하는 순으로, x좌표가 같으면 y좌표가 증가하는 순서로 정렬한 다음 출력하는 프로그램을 작성하시오.',
      inputExample: '5\n3 4\n1 1\n1 -1\n2 2\n3 3',
      outputExample: '1 -1\n1 1\n2 2\n3 3\n3 4',
      solutionJAVA: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[][] pts = new int[n][2];
        for (int i = 0; i < n; i++) {
            pts[i][0] = sc.nextInt();
            pts[i][1] = sc.nextInt();
        }
        Arrays.sort(pts, (a, b) -> a[0] == b[0] ? a[1] - b[1] : a[0] - b[0]);
        for (int[] p : pts) System.out.println(p[0] + " " + p[1]);
    }
}`
    },
    {
      id: 'M10',
      title: '수 찾기',
      desc: 'N개의 정수 A[1], A[2], ..., A[N]이 주어져 있을 때, 이 안에 X라는 정수가 존재하는지 알아내는 프로그램을 작성하시오.',
      inputExample: '5\n4 1 5 2 3\n5\n1 3 7 9 5',
      outputExample: '1\n1\n0\n0\n1',
      solutionJAVA: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        Arrays.sort(arr);
        int m = sc.nextInt();
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < m; i++) {
            if (Arrays.binarySearch(arr, sc.nextInt()) >= 0)
                sb.append("1\\n");
            else
                sb.append("0\\n");
        }
        System.out.print(sb);
    }
}`
    },
    {
      id: 'M02',
      title: '직사각형에서 탈출',
      desc: '현재 (x, y)에 있을 때 직사각형의 경계선까지 가는 거리의 최솟값을 구하시오.',
      inputExample: '6 2 10 3',
      outputExample: '1',
      solutionJAVA: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int x = sc.nextInt(), y = sc.nextInt();
        int w = sc.nextInt(), h = sc.nextInt();
        System.out.println(Math.min(Math.min(x, w - x), Math.min(y, h - y)));
    }
}`
    }
  ],
  '어려움': [
    {
      id: 'H01',
      title: '토마토',
      desc: '창고에 보관되는 토마토가 모두 익을 때까지의 최소 날짜를 구하시오. 익은 토마토는 인접한 곳의 토마토에 영향을 준다.',
      inputExample: '6 4\n0 0 0 0 0 0\n0 0 0 0 0 0\n0 0 0 0 0 0\n0 0 0 0 0 1',
      outputExample: '8',
      solutionJAVA: `import java.util.*;

public class Main {
    static int m, n, h;
    static int[][][] box;
    static int[] dx = {1, -1, 0, 0, 0, 0};
    static int[] dy = {0, 0, 1, -1, 0, 0};
    static int[] dz = {0, 0, 0, 0, 1, -1};

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        m = sc.nextInt(); n = sc.nextInt(); h = sc.nextInt();
        box = new int[h][n][m];
        Queue<int[]> q = new LinkedList<>();
        int raw = 0;
        for (int z = 0; z < h; z++)
            for (int y = 0; y < n; y++)
                for (int x = 0; x < m; x++) {
                    box[z][y][x] = sc.nextInt();
                    if (box[z][y][x] == 1) q.add(new int[]{z, y, x});
                    else if (box[z][y][x] == 0) raw++;
                }
        if (raw == 0) { System.out.println(0); return; }
        int days = -1;
        while (!q.isEmpty()) {
            int size = q.size();
            for (int i = 0; i < size; i++) {
                int[] cur = q.poll();
                for (int d = 0; d < 6; d++) {
                    int nz = cur[0] + dz[d], ny = cur[1] + dy[d], nx = cur[2] + dx[d];
                    if (nz >= 0 && nz < h && ny >= 0 && ny < n && nx >= 0 && nx < m && box[nz][ny][nx] == 0) {
                        box[nz][ny][nx] = 1;
                        q.add(new int[]{nz, ny, nx});
                        raw--;
                    }
                }
            }
            days++;
        }
        System.out.println(raw == 0 ? days : -1);
    }
}`
    },
    {
      id: 'H02',
      title: 'Z',
      desc: '2^N × 2^N인 2차원 배열을 Z모양으로 탐색할 때, r행 c열을 몇 번째로 방문하는지 출력하는 프로그램을 작성하시오.',
      inputExample: '2 3 1',
      outputExample: '11',
      solutionJAVA: `import java.util.Scanner;

public class Main {
    static int r, c, cnt = 0;

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        r = sc.nextInt();
        c = sc.nextInt();
        solve(0, 0, (int) Math.pow(2, n));
        System.out.println(cnt);
    }

    static void solve(int x, int y, int size) {
        if (size == 1) return;
        int half = size / 2;
        int area = half * half;
        if (r < x + half && c < y + half) {
            solve(x, y, half);
        } else if (r < x + half && c >= y + half) {
            cnt += area;
            solve(x, y + half, half);
        } else if (r >= x + half && c < y + half) {
            cnt += area * 2;
            solve(x + half, y, half);
        } else {
            cnt += area * 3;
            solve(x + half, y + half, half);
        }
    }
}`
    },
    {
      id: 'H03',
      title: '연구소',
      desc: 'N×M인 지도에서 0은 빈 칸, 1은 벽, 2는 바이러스이다. 벽을 꼭 3개 세워 바이러스가 퍼질 수 없는 안전 영역의 최대 크기를 구하시오.',
      inputExample: '4 6\n... (연구소 지도)',
      outputExample: '9',
      solutionJAVA: `import java.util.*;

public class Main {
    static int n, m, max = 0;
    static int[][] map;

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        n = sc.nextInt(); m = sc.nextInt();
        map = new int[n][m];
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++)
                map[i][j] = sc.nextInt();
        wall(0);
        System.out.println(max);
    }

    static void wall(int cnt) {
        if (cnt == 3) { virus(); return; }
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++)
                if (map[i][j] == 0) {
                    map[i][j] = 1;
                    wall(cnt + 1);
                    map[i][j] = 0;
                }
    }

    static void virus() {
        int[][] copy = new int[n][m];
        Queue<int[]> q = new LinkedList<>();
        for (int i = 0; i < n; i++)
            for (int j = 0; j < m; j++) {
                copy[i][j] = map[i][j];
                if (copy[i][j] == 2) q.offer(new int[]{i, j});
            }
        int[] dx = {0, 0, -1, 1}, dy = {-1, 1, 0, 0};
        while (!q.isEmpty()) {
            int[] cur = q.poll();
            for (int d = 0; d < 4; d++) {
                int nx = cur[0] + dx[d], ny = cur[1] + dy[d];
                if (nx >= 0 && ny >= 0 && nx < n && ny < m && copy[nx][ny] == 0) {
                    copy[nx][ny] = 2;
                    q.offer(new int[]{nx, ny});
                }
            }
        }
        int safe = 0;
        for (int[] row : copy) for (int v : row) if (v == 0) safe++;
        if (safe > max) max = safe;
    }
}`
    },
    {
      id: 'H04',
      title: '토마토',
      desc: '창고에 보관된 토마토들이 며칠이 지나면 다 익게 되는지 최소 일수를 구하는 프로그램을 작성하시오. 3차원 배열을 고려하세요.',
      inputExample: '5 3 1\n... (3D 창고)',
      outputExample: '-1',
      solutionJAVA: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int m = sc.nextInt(), n = sc.nextInt(), h = sc.nextInt();
        int[][][] box = new int[h][n][m];
        Queue<int[]> q = new LinkedList<>();
        int unripe = 0;
        for (int i = 0; i < h; i++)
            for (int j = 0; j < n; j++)
                for (int k = 0; k < m; k++) {
                    box[i][j][k] = sc.nextInt();
                    if (box[i][j][k] == 1) q.offer(new int[]{i, j, k});
                    else if (box[i][j][k] == 0) unripe++;
                }
        if (unripe == 0) { System.out.println(0); return; }
        int[] dz = {0, 0, 0, 0, -1, 1}, dx = {0, 0, -1, 1, 0, 0}, dy = {-1, 1, 0, 0, 0, 0};
        int days = 0;
        while (!q.isEmpty()) {
            int size = q.size();
            for (int s = 0; s < size; s++) {
                int[] cur = q.poll();
                for (int d = 0; d < 6; d++) {
                    int nz = cur[0] + dz[d], nx = cur[1] + dx[d], ny = cur[2] + dy[d];
                    if (nz >= 0 && nx >= 0 && ny >= 0 && nz < h && nx < n && ny < m && box[nz][nx][ny] == 0) {
                        box[nz][nx][ny] = 1;
                        unripe--;
                        q.offer(new int[]{nz, nx, ny});
                    }
                }
            }
            days++;
        }
        System.out.println(unripe == 0 ? days - 1 : -1);
    }
}`
    },
    {
      id: 'H05',
      title: '벽 부수고 이동하기',
      desc: 'N×M의 행렬에서 (1,1)에서 (N,M)으로 이동할 때 최단 경로를 구하시오. 벽을 한 개까지 부술 수 있습니다.',
      inputExample: '6 4\n0100\n1110\n1000\n0000\n0111\n0000',
      outputExample: '15',
      solutionJAVA: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), m = sc.nextInt();
        sc.nextLine();
        int[][] map = new int[n][m];
        for (int i = 0; i < n; i++) {
            String line = sc.nextLine();
            for (int j = 0; j < m; j++)
                map[i][j] = line.charAt(j) - '0';
        }
        int[][][] dist = new int[n][m][2];
        for (int[][] a : dist) for (int[] b : a) Arrays.fill(b, -1);
        Queue<int[]> q = new LinkedList<>();
        q.offer(new int[]{0, 0, 0});
        dist[0][0][0] = 1;
        int[] dx = {0, 0, -1, 1}, dy = {-1, 1, 0, 0};
        while (!q.isEmpty()) {
            int[] cur = q.poll();
            int x = cur[0], y = cur[1], b = cur[2];
            if (x == n - 1 && y == m - 1) {
                System.out.println(dist[x][y][b]);
                return;
            }
            for (int d = 0; d < 4; d++) {
                int nx = x + dx[d], ny = y + dy[d];
                if (nx < 0 || ny < 0 || nx >= n || ny >= m) continue;
                if (map[nx][ny] == 0 && dist[nx][ny][b] == -1) {
                    dist[nx][ny][b] = dist[x][y][b] + 1;
                    q.offer(new int[]{nx, ny, b});
                }
                if (map[nx][ny] == 1 && b == 0 && dist[nx][ny][1] == -1) {
                    dist[nx][ny][1] = dist[x][y][b] + 1;
                    q.offer(new int[]{nx, ny, 1});
                }
            }
        }
        System.out.println(-1);
    }
}`
    },
    {
      id: 'H06',
      title: '가장 긴 증가하는 부분 수열 2',
      desc: '수열 A가 주어졌을 때, 가장 긴 증가하는 부분 수열의 길이를 구하시오. O(N log N) 풀이를 권장합니다.',
      inputExample: '6\n10 20 10 30 20 50',
      outputExample: '4',
      solutionJAVA: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] arr = new int[n];
        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();
        List<Integer> lis = new ArrayList<>();
        for (int x : arr) {
            int pos = Collections.binarySearch(lis, x);
            if (pos < 0) pos = -(pos + 1);
            if (pos == lis.size()) lis.add(x);
            else lis.set(pos, x);
        }
        System.out.println(lis.size());
    }
}`
    },
    {
      id: 'H07',
      title: 'LCS',
      desc: 'LCS(Longest Common Subsequence, 최장 공통 부분 수열) 문제는 두 수열이 주어졌을 때, 모두의 부분 수열이 되는 수열 중 가장 긴 것을 찾는 문제이다.',
      inputExample: 'ACAYKP\nCAPCAK',
      outputExample: '4',
      solutionJAVA: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String a = sc.nextLine(), b = sc.nextLine();
        int[][] dp = new int[a.length() + 1][b.length() + 1];
        for (int i = 1; i <= a.length(); i++)
            for (int j = 1; j <= b.length(); j++)
                if (a.charAt(i - 1) == b.charAt(j - 1))
                    dp[i][j] = dp[i - 1][j - 1] + 1;
                else
                    dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
        System.out.println(dp[a.length()][b.length()]);
    }
}`
    },
    {
      id: 'H08',
      title: '외판원 순회',
      desc: '외판원이 한 도시에서 출발해 N개의 모든 도시를 한 번씩 방문하고 다시 원래 도시로 돌아오는 최소 비용을 구하시오. (TSP)',
      inputExample: '4\n0 10 15 20\n5 0 9 10\n6 13 0 12\n8 8 9 0',
      outputExample: '35',
      solutionJAVA: `import java.util.*;

public class Main {
    static int n;
    static int[][] w, dp;
    static final int INF = 16_000_000;

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        n = sc.nextInt();
        w = new int[n][n];
        dp = new int[n][1 << n];
        for (int i = 0; i < n; i++) {
            Arrays.fill(dp[i], -1);
            for (int j = 0; j < n; j++)
                w[i][j] = sc.nextInt();
        }
        System.out.println(tsp(0, 1));
    }

    static int tsp(int cur, int visited) {
        if (visited == (1 << n) - 1)
            return w[cur][0] == 0 ? INF : w[cur][0];
        if (dp[cur][visited] != -1) return dp[cur][visited];
        dp[cur][visited] = INF;
        for (int next = 0; next < n; next++) {
            if ((visited & (1 << next)) != 0 || w[cur][next] == 0) continue;
            dp[cur][visited] = Math.min(dp[cur][visited],
                tsp(next, visited | (1 << next)) + w[cur][next]);
        }
        return dp[cur][visited];
    }
}`
    },
    {
      id: 'H09',
      title: '네트워크 복구',
      desc: 'N개의 컴퓨터와 M개의 회선이 주어질 때, 슈퍼컴퓨터가 다른 컴퓨터들과 통신하게 하기 위해 복구해야 하는 회선의 개수와 회선 번호를 구하시오.',
      inputExample: '4 5\n... (간선 정보)',
      outputExample: '3\n1 2\n2 4\n1 3',
      solutionJAVA: `import java.util.*;

public class Main {
    static class Edge implements Comparable<Edge> {
        int to, cost;
        Edge(int to, int cost) { this.to = to; this.cost = cost; }
        public int compareTo(Edge o) { return this.cost - o.cost; }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), m = sc.nextInt();
        List<Edge>[] graph = new List[n + 1];
        for (int i = 1; i <= n; i++) graph[i] = new ArrayList<>();
        for (int i = 0; i < m; i++) {
            int a = sc.nextInt(), b = sc.nextInt(), c = sc.nextInt();
            graph[a].add(new Edge(b, c));
            graph[b].add(new Edge(a, c));
        }
        int[] dist = new int[n + 1], prev = new int[n + 1];
        Arrays.fill(dist, Integer.MAX_VALUE);
        dist[1] = 0;
        PriorityQueue<Edge> pq = new PriorityQueue<>();
        pq.offer(new Edge(1, 0));
        while (!pq.isEmpty()) {
            Edge cur = pq.poll();
            if (cur.cost > dist[cur.to]) continue;
            for (Edge e : graph[cur.to]) {
                if (dist[e.to] > dist[cur.to] + e.cost) {
                    dist[e.to] = dist[cur.to] + e.cost;
                    prev[e.to] = cur.to;
                    pq.offer(new Edge(e.to, dist[e.to]));
                }
            }
        }
        int cnt = 0;
        for (int i = 2; i <= n; i++) if (prev[i] != 0) cnt++;
        System.out.println(cnt);
        for (int i = 2; i <= n; i++)
            if (prev[i] != 0) System.out.println(prev[i] + " " + i);
    }
}`
    },
    {
      id: 'H10',
      title: '최소비용 구하기 2',
      desc: 'n개의 도시와 m개의 버스가 주어졌을 때, A에서 B까지 가는데 드는 최소 비용과 최소 비용을 갖는 경로에 포함된 도시의 개수, 도시를 순서대로 출력하시오.',
      inputExample: '5\n8\n... (간선 정보)\n1 5',
      outputExample: '7\n4\n1 2 3 5',
      solutionJAVA: `import java.util.*;

public class Main {
    static class Edge implements Comparable<Edge> {
        int to, cost;
        Edge(int to, int cost) { this.to = to; this.cost = cost; }
        public int compareTo(Edge o) { return this.cost - o.cost; }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), m = sc.nextInt();
        List<Edge>[] graph = new List[n + 1];
        for (int i = 1; i <= n; i++) graph[i] = new ArrayList<>();
        for (int i = 0; i < m; i++) {
            int a = sc.nextInt(), b = sc.nextInt(), c = sc.nextInt();
            graph[a].add(new Edge(b, c));
        }
        int start = sc.nextInt(), end = sc.nextInt();
        int[] dist = new int[n + 1], prev = new int[n + 1];
        Arrays.fill(dist, Integer.MAX_VALUE);
        dist[start] = 0;
        PriorityQueue<Edge> pq = new PriorityQueue<>();
        pq.offer(new Edge(start, 0));
        while (!pq.isEmpty()) {
            Edge cur = pq.poll();
            if (cur.cost > dist[cur.to]) continue;
            for (Edge e : graph[cur.to]) {
                if (dist[e.to] > dist[cur.to] + e.cost) {
                    dist[e.to] = dist[cur.to] + e.cost;
                    prev[e.to] = cur.to;
                    pq.offer(new Edge(e.to, dist[e.to]));
                }
            }
        }
        System.out.println(dist[end]);
        Stack<Integer> path = new Stack<>();
        for (int v = end; v != 0; v = prev[v]) path.push(v);
        System.out.println(path.size());
        while (path.size() > 1) System.out.print(path.pop() + " ");
        System.out.println(path.pop());
    }
}`
    }
  ]
};

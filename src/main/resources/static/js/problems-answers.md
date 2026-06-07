# 문제 정답 모음 (90문제)

---

## 쉬움 (easy) — 30문제

### E01 — 변수 선언 (fill blank)
**질문**: _____ x = 10; System.out.println(x);
**JAVA**: int | **PYTHON**: int | **CPP**: int

### E02 — 반복문 키워드 (multiple choice)
**질문**: 0부터 4까지 반복하는 반복문의 키워드는?
**보기**: 1. for  2. while  3. if  4. switch
**정답**: 1. for

### E03 — 출력값 (short answer)
**질문**: System.out.println(1+2); 의 출력값은? (숫자만 입력)
**정답**: 3

### E04 — 논리 NOT (fill blank)
**질문**: boolean flag = false; if (!_____) { System.out.println("참"); }
**JAVA**: flag | **PYTHON**: flag | **CPP**: flag

### E05 — 주석 기호 (multiple choice)
**질문**: Java와 C++에서 한 줄 주석을 표시하는 기호는?
**보기**: 1. //  2. #  3. /**  4. --
**정답**: 1. //

### E06 — 증가 결과 (short answer)
**질문**: int x = 5; x++; System.out.println(x); 의 출력값은? (숫자만)
**정답**: 6

### E07 — 논리 AND (fill blank)
**질문**: if (a > 0 _____ b > 0) { ... }
**JAVA**: && | **PYTHON**: and | **CPP**: &&

### E08 — 출력 함수 (multiple choice)
**질문**: Python에서 화면에 출력하는 함수는?
**보기**: 1. print  2. echo  3. cout  4. write
**정답**: 1. print

### E09 — 문자열 합 (short answer)
**질문**: "Hello" + "World" 의 결과는? (따옴표 없이 한단어로)
**정답**: HelloWorld

### E10 — return문 (fill blank)
**질문**: int add(int a, int b) { _____ a + b; }
**JAVA**: return | **PYTHON**: return | **CPP**: return

### E11 — 문자형 변수 (fill blank)
**질문**: _____ c = `A`; // 문자 한 글자를 저장할 때
**JAVA**: char | **PYTHON**: str | **CPP**: char

### E12 — 조건문 (multiple choice)
**질문**: 조건에 따라 실행 흐름을 나누는 키워드는?
**보기**: 1. if  2. for  3. while  4. switch
**정답**: 1. if

### E13 — 반복문 종료 (fill blank)
**질문**: for (int i=0; i<10; i++) { if (i==5) _____; } // 반복 즉시 종료
**JAVA**: break | **PYTHON**: break | **CPP**: break

### E14 — 참거짓 자료형 (multiple choice)
**질문**: true/false를 저장하는 자료형은?
**보기**: 1. int  2. char  3. boolean  4. float
**정답**: 3. boolean

### E15 — 다음 반복 (fill blank)
**질문**: for (int i=0; i<10; i++) { if (i%2==0) _____; } // 다음 반복으로 건너뛰기
**JAVA**: continue | **PYTHON**: continue | **CPP**: continue

### E16 — 클래스 선언 (multiple choice)
**질문**: Java에서 클래스를 선언할 때 사용하는 키워드는?
**보기**: 1. function  2. class  3. struct  4. object
**정답**: 2. class

### E17 — 객체 생성 (fill blank)
**질문**: Scanner sc = _____ Scanner(System.in); // 새 객체 생성
**JAVA**: new | **PYTHON**: new | **CPP**: new

### E18 — 메소드 접근제어 (multiple choice)
**질문**: 모든 클래스에서 접근 가능한 접근 제어자는?
**보기**: 1. private  2. protected  3. public  4. default
**정답**: 3. public

### E19 — 정적 메소드 (fill blank)
**질문**: public _____ void main(String[] args) { ... } // 객체 생성 없이 호출
**JAVA**: static | **PYTHON**: @staticmethod | **CPP**: static

### E20 — 예외 처리 (multiple choice)
**질문**: 예외를 처리하는 키워드 쌍은?
**보기**: 1. if-else  2. try-catch  3. for-while  4. switch-case
**정답**: 2. try-catch

### X01 — 논리 OR (fill blank)
**질문**: if (a > 0 _____ b > 0) { ... } // 둘 중 하나라도 참이면 실행
**JAVA**: || | **PYTHON**: or | **CPP**: ||

### X02 — switch-case (multiple choice)
**질문**: switch문에서 모든 case 이후에 실행되는 키워드는?
**보기**: 1. default  2. else  3. break  4. continue
**정답**: 1. default

### X03 — 상속 (fill blank)
**질문**: class Dog _____ Animal { ... } // 부모 클래스 상속
**JAVA**: extends | **PYTHON**: (Animal) | **CPP**: : public

### X04 — 인터페이스 (multiple choice)
**질문**: Java에서 인터페이스를 구현할 때 사용하는 키워드는?
**보기**: 1. extends  2. implements  3. inherit  4. override
**정답**: 2. implements

### X05 — throw (fill blank)
**질문**: throw new _____Exception("에러"); // 예외 발생
**JAVA**: IllegalArgument | **PYTHON**: Value | **CPP**: runtime

### X06 — final (multiple choice)
**질문**: 변수를 상수처럼 변경 불가능하게 만드는 키워드는?
**보기**: 1. static  2. final  3. const  4. immutable
**정답**: 2. final

### X07 — 패키지 (fill blank)
**질문**: _____ java.util.Scanner; // 외부 클래스를 가져올 때
**JAVA**: import | **PYTHON**: import | **CPP**: #include

### X08 — this (multiple choice)
**질문**: 현재 객체를 가리키는 키워드는?
**보기**: 1. this  2. self  3. me  4. current
**정답**: 1. this

### X09 — switch-case (fill blank)
**질문**: switch (n) { case 1: _____; case 2: ... } // case 실행 후 다음 case로 넘어가지 않게
**JAVA**: break | **PYTHON**: break | **CPP**: break

### X10 — void (multiple choice)
**질문**: 값을 반환하지 않는 메소드의 반환 타입은?
**보기**: 1. int  2. void  3. null  4. None
**정답**: 2. void

---

## 보통 (medium) — 30문제

### M01 — 배열 길이 (fill blank)
**질문**: int[] arr = {3, 1, 4, 1, 5}; for (int i = 0; i < arr._____; i++) { ... }
**JAVA**: length | **PYTHON**: len(arr) | **CPP**: size()

### M02 — 소수 판별 (fill blank)
**질문**: int n = 11; boolean isPrime = true; for (int i = 2; i < n; i++) {     if (n % i == _____) { isPrime ...
**JAVA**: 0, false | **PYTHON**: 0, False | **CPP**: 0, false

### M03 — 버블정렬 1회전 (multiple choice)
**질문**: int[] a = {5, 2, 8, 1, 3}을 버블정렬(오름차순) 1회전 후 배열 상태는?
**보기**: 1. 2,5,1,3,8  2. 1,2,3,5,8  3. 5,2,8,1,3  4. 8,5,3,2,1
**정답**: 1. 2,5,1,3,8

### M04 — 팩토리얼 (fill blank)
**질문**: int n = 5; int result = 1; for (int i = _____; i <= n; i++) {     result _____= i; }
**JAVA**: 2, * | **PYTHON**: 2, * | **CPP**: 2, *

### M05 — 문자열 뒤집기 (fill blank)
**질문**: String s = "hello"; String rev = ""; for (int i = s._____() - 1; i >= 0; i_____) {     rev += s.char...
**JAVA**: length, -- | **PYTHON**: len,  -= 1 | **CPP**: length, --

### M06 — 이진수 변환 (short answer)
**질문**: 10진수 13을 2진수로 변환한 값은? (숫자만)
**정답**: 1101

### M07 — while 반복 횟수 (multiple choice)
**질문**: int i=0; while(i<10) { i+=2; } 반복문은 몇 번 실행되나요?
**보기**: 1. 5  2. 10  3. 6  4. 4
**정답**: 1. 5

### M08 — 문자열 replace (short answer)
**질문**: String s = "aabbcc"; s.replace("a","x")의 결과는?
**정답**: xxbbcc

### M09 — 피보나치 (multiple choice)
**질문**: 피보나치 수열 0,1,1,2,3,5,... 의 6번째(0-index) 값은?
**보기**: 1. 5  2. 8  3. 13  4. 6
**정답**: 2. 8

### M10 — 배열 합계 (short answer)
**질문**: int[] a = {2,4,6,8}; 모든 요소의 합은?
**정답**: 20

### M11 — 배열 정렬 (fill blank)
**질문**: Arrays._____(arr); // Java 배열을 오름차순으로 정렬하는 메소드
**JAVA**: sort | **PYTHON**: sorted | **CPP**: sort

### M12 — 최댓값 (multiple choice)
**질문**: Math._____(3, 7, 2)의 결과는?
**보기**: 1. 3  2. 7  3. 2  4. 10
**정답**: 2. 7

### M13 — 문자열 길이 (fill blank)
**질문**: String s = "hello"; int len = s._____(); // 문자열의 길이를 구하는 메소드
**JAVA**: length | **PYTHON**: len | **CPP**: length

### M14 — 문자열 분할 (multiple choice)
**질문**: "a,b,c".split(",")의 결과 길이는?
**보기**: 1. 2  2. 3  3. 4  4. 1
**정답**: 2. 3

### M15 — 문자열 인덱스 (fill blank)
**질문**: String s = "programming"; char c = s._____(0); // 0번째 문자를 가져오는 메소드
**JAVA**: charAt | **PYTHON**: [0] | **CPP**: at

### M16 — List 추가 (multiple choice)
**질문**: ArrayList에서 맨 끝에 요소를 추가하는 메소드는?
**보기**: 1. insert  2. append  3. add  4. push
**정답**: 3. add

### M17 — List 크기 (fill blank)
**질문**: ArrayList<Integer> list = new ArrayList<>(); list.add(1); list.add(2); int size = list._____(); // 리...
**JAVA**: size | **PYTHON**: len | **CPP**: size

### M18 — 문자열 포함 (multiple choice)
**질문**: String s = "abcdef"; s.contains("cd")의 결과는?
**보기**: 1. true  2. false  3. True  4. False
**정답**: 1. true

### M19 — 문자열 변환 (fill blank)
**질문**: int num = 42; String s = String._____(num); // 숫자를 문자열로 변환하는 메소드
**JAVA**: valueOf | **PYTHON**: str | **CPP**: to_string

### M20 — 문자열 비교 (multiple choice)
**질문**: Java에서 문자열 내용을 비교할 때 사용하는 메소드는?
**보기**: 1. ==  2. equals  3. compare  4. match
**정답**: 2. equals

### X11 — StringBuilder (fill blank)
**질문**: StringBuilder sb = new StringBuilder(); sb._____("hello"); // 문자열을 끝에 추가하는 메소드
**JAVA**: append | **PYTHON**: append | **CPP**: append

### X12 — substring (multiple choice)
**질문**: "hello".substring(1, 3)의 결과는?
**보기**: 1. el  2. ell  3. hel  4. lo
**정답**: 1. el

### X13 — toCharArray (fill blank)
**질문**: String s = "abc"; char[] arr = s._____(); // 문자열을 문자 배열로 변환하는 메소드
**JAVA**: toCharArray | **PYTHON**: list | **CPP**: c_str

### X14 — indexOf (multiple choice)
**질문**: "banana".indexOf("na")의 결과는?
**보기**: 1. 1  2. 2  3. 3  4. 4
**정답**: 2. 2

### X15 — trim (fill blank)
**질문**: String s = "  hello  "; String t = s._____(); // 양쪽 공백을 제거하는 메소드
**JAVA**: trim | **PYTHON**: strip | **CPP**: trim

### X16 — parseInt (multiple choice)
**질문**: Integer.parseInt("123")의 결과는?
**보기**: 1. 123  2. "123"  3. NaN  4. 오류
**정답**: 1. 123

### X17 — Collections.sort (fill blank)
**질문**: List<Integer> list = Arrays.asList(3,1,4); Collections._____(list); // 리스트를 정렬하는 메소드
**JAVA**: sort | **PYTHON**: sort | **CPP**: sort

### X18 — Math.min (multiple choice)
**질문**: Math.min(10, 5, 8)의 결과는?
**보기**: 1. 10  2. 5  3. 8  4. 3
**정답**: 2. 5

### X19 — equalsIgnoreCase (fill blank)
**질문**: String a = "Hello"; boolean same = a._____("hello"); // 대소문자 구분 없이 비교하는 메소드
**JAVA**: equalsIgnoreCase | **PYTHON**: lower()== | **CPP**: strcasecmp

### X20 — replaceAll (multiple choice)
**질문**: "aabbaabb".replaceAll("a", "x")의 결과는?
**보기**: 1. xxbbxxbb  2. xxbbaabb  3. aabbaabb  4. xxbbaaxb
**정답**: 1. xxbbxxbb

---

## 어려움 (hard) — 30문제

### H01 — 포인터 결과 (multiple choice)
**질문**: C++에서 int a=10; int* p=&a; cout<<*p; 의 출력값은?
**보기**: 1. 10  2. 주소값  3. a  4. 오류 발생
**정답**: 1. 10

### H02 — 2진수 변환 (short answer)
**질문**: 10진수 10을 2진수로 변환하면? (숫자만)
**정답**: 1010

### H03 — 시간복잡도 (multiple choice)
**질문**: 버블 정렬의 평균 시간복잡도는?
**보기**: 1. O(n)  2. O(n log n)  3. O(n²)  4. O(2ⁿ)
**정답**: 3. O(n²)

### H04 — 참조 반환 (fill blank)
**질문**: int& ref = x; ref = 5; // x의 값은? (숫자만)
**JAVA**: 5 | **PYTHON**: 5 | **CPP**: 5

### H05 — DFS 자료구조 (multiple choice)
**질문**: 그래프를 DFS로 방문할 때 사용하는 자료구조는?
**보기**: 1. Queue  2. Stack  3. Heap  4. Array
**정답**: 2. Stack

### H06 — 산술 결과 (short answer)
**질문**: int a=7, b=3; a/b + a%b 의 결과값은? (숫자만)
**정답**: 3

### H07 — DP 핵심 (multiple choice)
**질문**: 동적계획법(DP)의 핵심 특징은?
**보기**: 1. 분할정복  2. 메모이제이션  3. 백트래킹  4. 브루트포스
**정답**: 2. 메모이제이션

### H08 — 비트연산 (short answer)
**질문**: 5 & 3 의 결과값은? (비트 AND) (숫자만)
**정답**: 1

### H09 — 포인터 연산 (fill blank)
**질문**: int arr[] = {1,2,3}; cout << *(arr+1); // 출력값은? (숫자만)
**JAVA**: 2 | **PYTHON**: 2 | **CPP**: 2

### H10 — 정렬 결과 (short answer)
**질문**: {3,1,4,1,5}를 버블정렬 1회전 후 배열은? (쉼표로 구분)
**정답**: 1,3,1,4,5

### H11 — 이진탐색 전제 (multiple choice)
**질문**: 이진 탐색이 동작하려면 데이터가 어떤 상태여야 하나?
**보기**: 1. 정렬된 상태  2. 랜덤 상태  3. 역순 상태  4. 중복 없는 상태
**정답**: 1. 정렬된 상태

### H12 — 이진탐색 복잡도 (short answer)
**질문**: 이진 탐색의 시간복잡도는? (예: O(log n))
**정답**: O(log n)

### H13 — 비트 시프트 (fill blank)
**질문**: 1 << _____ 는 8이다. (숫자만)
**JAVA**: 3 | **PYTHON**: 3 | **CPP**: 3

### H14 — BFS (multiple choice)
**질문**: 무가중치 그래프에서 최단 경로를 찾을 때 사용하는 탐색은?
**보기**: 1. DFS  2. BFS  3. DP  4. Greedy
**정답**: 2. BFS

### H15 — ASCII (short answer)
**질문**: 문자 `A`의 ASCII 값은? (숫자만)
**정답**: 65

### H16 — 모듈러 (fill blank)
**질문**: 17 % 5 = _____ (숫자만)
**JAVA**: 2 | **PYTHON**: 2 | **CPP**: 2

### H17 — 키-값 저장 (multiple choice)
**질문**: 키-값 쌍을 저장하는 자료구조는?
**보기**: 1. Stack  2. Queue  3. Map  4. Array
**정답**: 3. Map

### H18 — 스택 오버플로우 (short answer)
**질문**: 재귀 호출이 너무 깊어질 때 발생하는 오류는? (영문)
**정답**: stack overflow

### H19 — 비트 AND (fill blank)
**질문**: 5 & 3 = _____ (숫자만)
**JAVA**: 1 | **PYTHON**: 1 | **CPP**: 1

### H20 — DP 핵심 (multiple choice)
**질문**: 동적계획법의 핵심은?
**보기**: 1. 중복 계산 저장  2. 무한 반복  3. 랜덤 탐색  4. 파일 입출력
**정답**: 1. 중복 계산 저장

### X21 — 퀵정렬 평균 (multiple choice)
**질문**: 퀵 정렬의 평균 시간복잡도는?
**보기**: 1. O(n)  2. O(n log n)  3. O(n²)  4. O(2ⁿ)
**정답**: 2. O(n log n)

### X22 — 힙 (short answer)
**질문**: 최소값을 O(1)에 조회할 수 있는 자료구조는? (영문)
**정답**: heap

### X23 — 다익스트라 (fill blank)
**질문**: 양의 가중치 그래프에서 최단 경로를 찾는 알고리즘은 _____ 알고리즘이다.
**JAVA**: Dijkstra | **PYTHON**: Dijkstra | **CPP**: Dijkstra

### X24 — O(1) 접근 (multiple choice)
**질문**: 임의의 인덱스에 O(1)로 접근 가능한 자료구조는?
**보기**: 1. LinkedList  2. Array  3. Tree  4. Stack
**정답**: 2. Array

### X25 — 우선순위 큐 (fill blank)
**질문**: PriorityQueue는 _____ 자료구조를 기반으로 구현된다.
**JAVA**: Heap | **PYTHON**: Heap | **CPP**: Heap

### X26 — Set 특징 (multiple choice)
**질문**: HashSet의 특징은?
**보기**: 1. 중복 가능  2. 중복 불가  3. 정렬 보장  4. 순서 보장
**정답**: 2. 중복 불가

### X27 — 인터페이스 구현 (fill blank)
**질문**: class MyList _____ List { ... } // 인터페이스를 구현할 때 사용하는 키워드
**JAVA**: implements | **PYTHON**: (List) | **CPP**: : public

### X28 — AVL 트리 (multiple choice)
**질문**: AVL 트리는 어떤 성질을 만족하는 이진 탐색 트리인가?
**보기**: 1. 균형  2. 완전  3. 포화  4. 이상
**정답**: 1. 균형

### X29 — Comparator (fill blank)
**질문**: Collections.sort(list, new _____() { ... }); // 정렬 기준을 커스텀하게 지정하는 인터페이스
**JAVA**: Comparator | **PYTHON**: key | **CPP**: compare

### X30 — 플로이드-워셜 (multiple choice)
**질문**: 모든 쌍 최단 경로를 구하는 알고리즘은?
**보기**: 1. Dijkstra  2. Floyd-Warshall  3. Prim  4. Kruskal
**정답**: 2. Floyd-Warshall


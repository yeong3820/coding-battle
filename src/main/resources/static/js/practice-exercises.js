const practiceExercises = {
  '쉬움': [
    {
      id: 'PE01',
      title: '기본 출력',
      desc: '다음 코드의 빈칸을 채우세요.\n\n[1]("Hello, World!");',
      answer: { JAVA: 'System.out.println', PYTHON: 'print', CPP: 'cout <<' },
      explanation: '각 언어의 표준 출력 함수/명령입니다.',
      hint: '콘솔에 텍스트를 출력하는 함수명을 적으세요.'
    },
    {
      id: 'PE02',
      title: '변수 선언',
      desc: '정수형 변수 x를 선언하는 코드의 빈칸을 채우세요.\n\n[1] x = 10;',
      answer: { JAVA: 'int', PYTHON: 'x', CPP: 'int' },
      explanation: 'JAVA와 C++은 int 키워드가 필요하고, Python은 타입 선언 없이 변수명만 씁니다.',
      hint: '정수를 담는 변수 타입 키워드입니다.'
    },
    {
      id: 'PE03',
      title: 'for 반복문',
      desc: '0부터 4까지 출력하는 for문의 빈칸을 채우세요.\n\nfor ([1] i = 0; i < 5; i++)\n    System.out.println(i);',
      answer: { JAVA: 'int', PYTHON: 'for i in range(5):', CPP: 'int' },
      explanation: 'JAVA/C++은 int 타입 선언이 필요하고, Python은 range를 사용합니다.',
      hint: '반복문에서 카운터 변수의 타입을 선언합니다.'
    },
    {
      id: 'PE04',
      title: 'if 조걸문',
      desc: 'x가 10보다 크면 출력하는 조걸문의 빈칸을 채우세요.\n\n[1] (x > 10)\n    System.out.println("크다");',
      answer: { JAVA: 'if', PYTHON: 'if', CPP: 'if' },
      explanation: '세 언어 모두 if 키워드를 사용합니다.',
      hint: '조건을 검사하는 예약어입니다.'
    },
    {
      id: 'PE05',
      title: '메인 함수',
      desc: '프로그램의 시작점인 메인 함수의 빈칸을 채우세요.\n\n[1] main(String[] args) {',
      answer: { JAVA: 'public static void', PYTHON: 'def', CPP: 'int' },
      explanation: 'JAVA는 public static void, Python은 def, C++은 int를 사용합니다.',
      hint: 'JAVA에서는 접근제어 + static + 반환타입을 모두 써야 합니다.'
    },
    {
      id: 'PE06',
      title: '주석',
      desc: '한 줄 주석을 작성하는 기호는 무엇인가요?\n\n[1] 이것은 주석입니다',
      answer: { JAVA: '//', PYTHON: '#', CPP: '//' },
      explanation: 'JAVA/C++은 //를, Python은 #을 사용합니다.',
      hint: '한 줄을 주석 처리하는 기호입니다.'
    },
    {
      id: 'PE07',
      title: '논리 연산자 AND',
      desc: '두 조건이 모두 참일 때를 나타내는 논리 연산자는?\n\nif (a > 0 [1] b > 0)',
      answer: { JAVA: '&&', PYTHON: 'and', CPP: '&&' },
      explanation: 'JAVA/C++은 &&를, Python은 and를 사용합니다.',
      hint: '논리곱을 나타내는 연산자입니다.'
    },
    {
      id: 'PE08',
      title: '배열 선언',
      desc: '길이가 5인 정수 배열을 선언하세요.\n\n[1] arr = new int[5];',
      answer: { JAVA: 'int[]', PYTHON: 'arr', CPP: 'int' },
      explanation: 'JAVA는 int[], Python은 타입 없이, C++은 int arr[5] 또는 동적할당을 사용합니다.',
      hint: 'JAVA에서는 배열 타입을 명시합니다.'
    },
    {
      id: 'PE09',
      title: '반환문',
      desc: '메소드에서 값을 반환할 때 사용하는 키워드는?\n\n[1] x + y;',
      answer: { JAVA: 'return', PYTHON: 'return', CPP: 'return' },
      explanation: '세 언어 모두 return 키워드를 사용합니다.',
      hint: '메소드의 결과를 호출자에게 돌려주는 키워드입니다.'
    },
    {
      id: 'PE10',
      title: '증가 연산자',
      desc: '변수의 값을 1 증가시키는 연산자는?\n\nx = x [1];',
      answer: { JAVA: '++', PYTHON: '+ 1', CPP: '++' },
      explanation: 'JAVA/C++은 ++ 연산자를, Python은 + 1을 사용합니다.',
      hint: '1만큼 증가시키는 연산자입니다.'
    },
    {
      id: 'PE11',
      title: '문자열 타입',
      desc: '문자열 변수를 선언할 때 사용하는 타입/키워드는?\n\n[1] name = "Rocky";',
      answer: { JAVA: 'String', PYTHON: 'name', CPP: 'string' },
      explanation: 'JAVA는 String, Python은 타입 선언 없음, C++은 std::string을 사용합니다.',
      hint: 'JAVA에서 문자열을 나타내는 클래스명입니다.'
    },
    {
      id: 'PE12',
      title: 'while 반복문',
      desc: '조건이 참인 동안 반복하는 키워드는?\n\n[1] (i < 10) {\n    i++;\n}',
      answer: { JAVA: 'while', PYTHON: 'while', CPP: 'while' },
      explanation: '세 언어 모두 while 키워드를 사용합니다.',
      hint: '조건이 참일 때 계속 반복하는 루프입니다.'
    }
  ],
  '보통': [
    {
      id: 'PM01',
      title: '리스트/배열 길이',
      desc: '배열의 길이를 구하는 속성/함수는?\n\nint len = arr.[1];',
      answer: { JAVA: 'length', PYTHON: 'len(arr)', CPP: 'size()' },
      explanation: 'JAVA는 .length, Python은 len(), C++ vector는 .size()를 사용합니다.',
      hint: 'JAVA 배열의 길이를 나타내는 속성입니다.'
    },
    {
      id: 'PM02',
      title: '메소드/함수 정의',
      desc: '두 수를 더하는 메소드를 정의하세요.\n\n[1] int add(int a, int b) {\n    return a + b;\n}',
      answer: { JAVA: 'public static', PYTHON: 'def', CPP: 'int' },
      explanation: 'JAVA는 public static, Python은 def, C++은 반환타입만 사용합니다.',
      hint: 'JAVA에서는 public static 키워드를 사용합니다.'
    },
    {
      id: 'PM03',
      title: '문자열 길이',
      desc: '문자열의 길이를 구하는 메소드/함수는?\n\nint len = str.[1];',
      answer: { JAVA: 'length()', PYTHON: 'len(str)', CPP: 'length()' },
      explanation: 'JAVA와 C++은 .length(), Python은 len()을 사용합니다.',
      hint: 'JAVA String 클래스의 길이 메소드입니다.'
    },
    {
      id: 'PM04',
      title: '예외 처리',
      desc: '예외를 처리하는 구문의 빈칸을 채우세요.\n\n[1] {\n    int result = 10 / 0;\n} catch (Exception e) {\n    e.printStackTrace();\n}',
      answer: { JAVA: 'try', PYTHON: 'try:', CPP: 'try' },
      explanation: '세 언어 모두 try 키워드를 사용합니다.',
      hint: '예외가 발생할 수 있는 코드를 감싸는 블록입니다.'
    },
    {
      id: 'PM05',
      title: '클래스 선언',
      desc: '클래스를 선언하는 키워드는?\n\n[1] Person {\n    String name;\n}',
      answer: { JAVA: 'class', PYTHON: 'class', CPP: 'class' },
      explanation: '세 언어 모두 class 키워드를 사용합니다.',
      hint: '객체 지향 프로그래밍에서 객체의 설계도를 만드는 키워드입니다.'
    },
    {
      id: 'PM06',
      title: '클래스 인스턴스 생성',
      desc: '클래스의 인스턴스를 생성하는 키워드는?\n\nPerson p = [1] Person();',
      answer: { JAVA: 'new', PYTHON: 'Person()', CPP: 'new' },
      explanation: 'JAVA와 C++은 new 키워드를, Python은 new 없이 호출합니다.',
      hint: '객체를 새로 생성하는 키워드입니다.'
    },
    {
      id: 'PM07',
      title: '상속',
      desc: '클래스가 다른 클래스를 상속받을 때 사용하는 키워드는?\n\nclass Student [1] Person {',
      answer: { JAVA: 'extends', PYTHON: '(Person)', CPP: ': public' },
      explanation: 'JAVA는 extends, Python은 괄호 안에 부모 클래스, C++은 : public을 사용합니다.',
      hint: 'JAVA에서 상속을 나타내는 키워드입니다.'
    },
    {
      id: 'PM08',
      title: '문자열 비교',
      desc: '두 문자열의 내용이 같은지 비교하는 메소드는?\n\nif (str1.[1](str2))',
      answer: { JAVA: 'equals', PYTHON: '==', CPP: '==' },
      explanation: 'JAVA는 .equals(), Python과 C++은 ==를 사용합니다.',
      hint: 'JAVA에서 문자열 내용을 비교하는 메소드입니다.'
    },
    {
      id: 'PM09',
      title: '형변환',
      desc: '문자열을 정수로 변환하는 메소드/함수는?\n\nint num = [1]("123");',
      answer: { JAVA: 'Integer.parseInt', PYTHON: 'int', CPP: 'stoi' },
      explanation: 'JAVA는 Integer.parseInt(), Python은 int(), C++은 stoi()를 사용합니다.',
      hint: 'JAVA에서 문자열을 정수로 파싱하는 메소드입니다.'
    },
    {
      id: 'PM10',
      title: 'null 체크',
      desc: '변수가 null인지 확인하는 키워드는?\n\nif (obj [1] null)',
      answer: { JAVA: '==', PYTHON: 'is', CPP: '==' },
      explanation: 'JAVA/C++은 ==를, Python은 is를 사용합니다.',
      hint: 'JAVA에서 참조가 null인지 비교하는 연산자입니다.'
    },
    {
      id: 'PM11',
      title: '배열 정렬',
      desc: '배열을 오름차순으로 정렬하는 메소드/함수는?\n\n[1](arr);',
      answer: { JAVA: 'Arrays.sort', PYTHON: 'arr.sort()', CPP: 'sort' },
      explanation: 'JAVA는 Arrays.sort(), Python은 .sort(), C++은 std::sort()를 사용합니다.',
      hint: 'JAVA에서 배열을 정렬하는 클래스 메소드입니다.'
    },
    {
      id: 'PM12',
      title: '최대값',
      desc: '두 수 중 큰 값을 반환하는 메소드/함수는?\n\nint max = [1](a, b);',
      answer: { JAVA: 'Math.max', PYTHON: 'max', CPP: 'max' },
      explanation: 'JAVA는 Math.max(), Python은 max(), C++은 std::max()를 사용합니다.',
      hint: 'JAVA에서 두 수의 최대값을 구하는 메소드입니다.'
    }
  ],
  '어려움': [
    {
      id: 'PH01',
      title: '재귀 함수',
      desc: '재귀 호출에서 함수가 자기 자신을 다시 호출하는 키워드는?\n\n[1] factorial(n - 1);',
      answer: { JAVA: 'return', PYTHON: 'return', CPP: 'return' },
      explanation: '재귀 함수에서도 return 키워드를 사용하여 결과를 반환합니다.',
      hint: '함수의 결과를 반환하는 키워드입니다.'
    },
    {
      id: 'PH02',
      title: '정적 메소드',
      desc: '클래스 이름으로 직접 호출할 수 있는 메소드를 선언할 때 사용하는 키워드는?\n\n[1] void print() {',
      answer: { JAVA: 'public static', PYTHON: '@staticmethod', CPP: 'static' },
      explanation: 'JAVA는 public static, Python은 @staticmethod, C++은 static을 사용합니다.',
      hint: 'JAVA에서는 public static을 함께 사용합니다.'
    },
    {
      id: 'PH03',
      title: '인터페이스',
      desc: '인터페이스를 선언하는 키워드는?\n\n[1] Drawable {\n    void draw();\n}',
      answer: { JAVA: 'interface', PYTHON: 'class', CPP: 'class' },
      explanation: 'JAVA는 interface, Python과 C++은 class를 사용합니다(추상 클래스로 구현).',
      hint: 'JAVA에서 인터페이스를 정의하는 키워드입니다.'
    },
    {
      id: 'PH04',
      title: '제네릭',
      desc: '제네릭을 사용하여 정수 리스트를 선언하세요.\n\nList<[1]> list = new ArrayList<>();',
      answer: { JAVA: 'Integer', PYTHON: 'List[int]', CPP: 'int' },
      explanation: 'JAVA는 Integer, Python은 List[int], C++은 int를 사용합니다.',
      hint: 'JAVA에서 Integer 객체 타입을 사용합니다.'
    },
    {
      id: 'PH05',
      title: '람다식/화살표 함수',
      desc: '람다식을 작성하는 기호는?\n\nlist.forEach(x [1] System.out.println(x));',
      answer: { JAVA: '->', PYTHON: 'lambda x:', CPP: '[](int x)' },
      explanation: 'JAVA는 ->, Python은 lambda, C++은 [](params)를 사용합니다.',
      hint: 'JAVA에서 람다식의 화살표 기호입니다.'
    },
    {
      id: 'PH06',
      title: '스트림/리스트 컴프리헨션',
      desc: '리스트의 각 요소를 제곱하여 새 리스트를 만드는 메소드/표현은?\n\nList<Integer> squares = list.[1](x -> x * x).toList();',
      answer: { JAVA: 'stream().map', PYTHON: '[x*x for x in list]', CPP: 'transform' },
      explanation: 'JAVA는 stream().map(), Python은 리스트 컴프리헨션을 사용합니다.',
      hint: 'JAVA 스트림 API의 변환 메소드입니다.'
    },
    {
      id: 'PH07',
      title: '스레드',
      desc: '스레드를 생성하여 실행할 때 사용하는 메소드는?\n\nthread.[1]();',
      answer: { JAVA: 'start', PYTHON: 'start', CPP: 'join' },
      explanation: 'JAVA와 Python은 .start(), C++ thread는 생성자에서 시작하거나 .join()을 사용합니다.',
      hint: 'JAVA에서 스레드를 시작하는 메소드입니다.'
    },
    {
      id: 'PH08',
      title: '싱글톤 패턴',
      desc: '싱글톤 인스턴스를 가져오는 정적 메소드명은 보통?\n\npublic [1] Singleton getInstance() {',
      answer: { JAVA: 'static', PYTHON: 'def', CPP: 'static' },
      explanation: '싱글톤의 getInstance() 메소드는 static/def로 정의합니다.',
      hint: '클래스 레벨에서 호출 가능한 메소드 키워드입니다.'
    },
    {
      id: 'PH09',
      title: '동적 프로그래밍',
      desc: '피보나치 수열을 동적 프로그래밍으로 구현할 때 메모이제이션에 사용하는 자료구조는?\n\nint[] [1] = new int[n + 1];',
      answer: { JAVA: 'dp', PYTHON: 'dp', CPP: 'dp' },
      explanation: '세 언어 모두 배열/리스트를 사용하여 메모이제이션합니다.',
      hint: '동적 프로그래밍에서 결과를 저장하는 배열의 일반적인 이름입니다.'
    },
    {
      id: 'PH10',
      title: 'DFS 탐색',
      desc: 'DFS에서 방문 여부를 체크하는 배열을 초기화할 때 사용하는 기본값은?\n\nboolean[] visited = new boolean[n];  // 기본값: [1]',
      answer: { JAVA: 'false', PYTHON: 'False', CPP: 'false' },
      explanation: 'boolean/Boolean 배열의 기본값은 false입니다.',
      hint: 'boolean의 기본값입니다.'
    }
  ]
};

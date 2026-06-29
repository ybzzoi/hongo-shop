# 리턴문있는 jsx 반복문

```JSX


    // 1. 변수선언 => 상태변수(state(게터변수 state, abc, 세터함수 setState, setAbc)) 
    //    => 유즈스테이트(useState()) 훅(Hook) 관리한다.
    const [state, setState] = React.useState({
        슬라이드: []
    });


    // 2. 웹 API( Fetch(), Axios()) 
    //    => 유즈이팩트(useEffect()) 훅(Hook)에서 로딩시 실행하게 해준다.
    //    => 의존성 배열([])이 필요하다.
    //    외부데이터 가져오기 => 상태변수(state)에 저장  => 세터함수(setState)가 저장해준다.  
    React.useEffect(()=>{
        // 비동기방식 => 프로미스 기반 사용
        // Rest API(GET, POST)
        fetch('./data/main/section1/main_slide.json', {method:'GET'})
        // .then((response)=>{ return response.json() })  // 중괄호사용 => 리턴문 사용
        .then((response)=> response.json() )        // 권장 => 즉시리턴 => 중괄호 생략
        .then((data)=>{
            setState({
                슬라이드: data.슬라이드    // 세터함수(setState)가 저장해준다.  
            })
        })
        .catch((err)=>{
            console.log('fetch api 실패!')
            console.log(err)
        });







        // 문자열 = '대한민국 만세'
        // 문자열.split('') 글자단위 기준 자르기 ['대','한', '민', '국', ' ', '만', '세']
        // 문자열.split(' ') 공백 기준 자르기 ['대한민국', '만세']
        // 문자열.split(',') 쉼표 기준 자르기
        // 문자열.split('/') 슬래쉬 기준 자르기
        const 문자열 = '대한민국 만세 자주독립';
        console.log( 문자열.split('') )
        // ['대', '한', '민', '국', ' ', '만', '세', ' ', '자', '주', '독', '립']

        console.log( 문자열.split(' ') )
        // ['대한민국', '만세', '자주독립']

        console.log( 문자열.split(' ')[0] ) // 1단어 대한민국
        console.log( 문자열.split(' ')[1] ) // 2단어 만세
        console.log( 문자열.split(' ')[2] ) // 3단어 자주독립

        const 타이틀3 = "Fashion should be a form of escapism, and not a form of imprisonment"
        console.log( 타이틀3.split(',')[0] )        // Fashion should be a form of escapism
        console.log( 타이틀3.split(',')[1].trim() ) //  and not a form of imprisonment 맨앞에 공백포함


    }, []);  // [] 의존성 배열 => 1회만 실행해라





    //3. JSX 탬플릿 반복문 map() {자바스크립트 바인딩}
    // => 상태변수 => JSX => 탬플릿트에 바인딩 해준다.  => 게터변수를 사용한다. 



{   
    state.슬라이드.map((item)=>{
        return(
            <li className={item.클래스이름} key={item.id} data-key={item.id}>
                <img src={item.이미지} alt=""/>
                <div className="title">
                    <div>
                        <ul>
                            <li><h3>{item.타이틀1}</h3></li>
                            <li><h4>{item.타이틀2.split(' ')[0].trim()}<br/>{item.타이틀2.split(' ')[1].trim()}</h4></li>
                            <li><p>{item.타이틀3.split(',')[0].trim()}<br/>{item.타이틀3.split(',')[1].trim()}</p></li>
                            <li><a href="!#">{item.타이틀4}</a></li>
                        </ul>
                    </div>                                
                </div>                             
            </li>
        )
    })
    
}
```
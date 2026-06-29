# 리턴문없는_jsx_반복문

```JSX

   // 1. 상태변수 유즈스테트 훅
    const [state, setState] = React.useState({
        갤러리: []
    })


    // 2. 로딩시 실행 유즈이펙트 훅, 의존성 배열 []
    React.useEffect(()=>{

        const url ='./data/main/section2/gallery.json';
        fetch(url, {method:'GET'})
        .then((res)=>res.json())
        .then((data)=>{
            setState({
                갤러리: data.갤러리
            })
        })
        .catch((err)=>{
            console.log( err )
        });

    }, [])




    // 3. 탬플릿트 JSX 반복문 바인딩

{
state.갤러리.map((item, idx)=>
    <li className={`col col${idx+1}`} key={item.id} data-key={item.id}>
        <div className="gap">
            <img src={item.이미지} alt=""/>
        {
            // 타이틀이 있으면 출력 => 조건부 연산자 참이면 && 출력
            // 타이틀이 공백이 아니면 출력 
            // 타이틀이 공백이면 출력 안함
            // or  => || 둘중에 하나만 만족하면 되는것
            // and => && 둘다 모두 만족하는것
            // not => !  부정
            // const a = true
            // !a
            // (item.타이틀1 !=='' || item.타이틀2 !=='')  &&  // 2개중 하나라도 값이 있으면 출력
            (item.타이틀1 !=='' && item.타이틀2 !=='')  &&  // 2개모두 값이 있으면 출력                                     
            <div className="title">
                <ul className={`col${idx+1}-ul`}>
                    <li><h2>{item.타이틀1.split(' ')[0]}<br/>{item.타이틀1.split(' ')[1]}</h2></li>
                    <li><a href="!#">{item.타이틀2}</a></li>
                </ul>
            </div>
        }
        </div>
    </li>
    )
}
```
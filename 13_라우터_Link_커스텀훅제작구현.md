# 13 라우터 Link 커스텀 훅 제작 구현
useState() 리액트 훅
라우트 Link => a => 클릭이벤트 => navigate('/')
[costom]
[custom]
    커스텀컴포넌트 
    InputComponent.jsx

    커스텀훅 useCustomALink() 사용자 훅
    useCustomALink.js
    useCustomAtag.js
    useCustomA.js

    Link가 과하게 많은 컴포넌트 모두 a 링크 수정

    Link to="/null" => 
    <a href='!#' onClick={(e)=>onClickALink(e, href, state, bValue)}></a>

    naviage('/main#section3')  => location 생성
    location
    
```js
    // #section3 해시 태그 이동 바로가리  
    React.useEffect(()=>{
        if(location.hash){
            // console.log( location )  
            // 1. path - key  2. pathname /  3. hash #  4. state  5. search ?쿼리스트링

            // console.log( location.hash )
            document.querySelector(location.hash).scrollIntoView({behavior: 'smooth'});
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [location.key])  // 해시값이 변경되면 key 항상 변경된다.
    
    

```
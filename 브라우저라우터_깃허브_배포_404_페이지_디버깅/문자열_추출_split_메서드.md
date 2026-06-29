```js
        // 문자열 = '대한민국 만세'
        // 문자열.split('') 글자단위 기준 자르기 ['대','한', '민', '국', ' ', '만', '세']
        // 문자열.split(' ') 공백 기준 자르기 ['대한민국', '만세']
        // 문자열.split(',') 쉼표 기준 자르기
        // 문자열.split('/') 슬래쉬 기준 자르기
        // const 문자열 = '대한민국 만세 자주독립';
        // console.log( 문자열.split('') )
        // ['대', '한', '민', '국', ' ', '만', '세', ' ', '자', '주', '독', '립']

        // console.log( 문자열.split(' ') )
        // ['대한민국', '만세', '자주독립']

        // console.log( 문자열.split(' ')[0] ) // 1단어 대한민국
        // console.log( 문자열.split(' ')[1] ) // 2단어 만세
        // console.log( 문자열.split(' ')[2] ) // 3단어 자주독립

        // const 타이틀3 = "Fashion should be a form of escapism, and not a form of imprisonment"
        // console.log( 타이틀3.split(',')[0] )        // Fashion should be a form of escapism
        // console.log( 타이틀3.split(',')[1].trim() ) //  and not a form of imprisonment 맨앞에 공백포함

```
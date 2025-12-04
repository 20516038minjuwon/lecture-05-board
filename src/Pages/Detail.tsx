import { useEffect, useState } from "react";
import { useParams } from "react-router";
import type { Post } from "./Home.tsx";
/*
    1. typescript 이므로 받아오는 데이터에 대한 타입입력
    -> Home에 있는 type과 같으므로 Home에 있는 타입에 export를 붙여
        끌어다 쓴다.
    -> 하지만 state타입을 Post로 지정해주게되면 4개의 프로퍼피를 갖는 객체만 저장이 가능
    -> 따라서 초기값도 4개의 프로퍼티를 만족해야 함,,
    방법1) const[post,setPost]=useState<Post>({
        body: "", id: 0, title: "", userId: 0
    });
    방법2) const[post,setPost]=useState<Post | null>(null);
*/
function Detail(){
    /*
      2. state를 무엇을 잡아서 해야하는가 ?
      -> loading, post로 잡음
    */
    const {id} = useParams();
    /*
        react-router가 App에서 라우팅할 때 주소를 확인하여 :id로 하겠다 하였기에
        useParams()를 사용할 수 있다.
        주소록에 있는 주소를 끌어와 넣어주는 역할을 함
    */
    const[loading, setLoading] = useState(true);
    const[post,setPost]=useState<Post | null>(null);
    /*
         3. fetch 작업에 대한 코드 작성
         글목록을 받아오는 API :https://jsonplaceholder.typicode.com/posts/${id}
         fetch -> javascript 기본함수. import 불필요하는 비동기 함수
         fetch().then().then() 형식의 메소드 체인

         초기 렌더링 때, 일단 실행이 되지 않고 렌더링이 끝난 후 실행
         useEffect로 감싸주면 안에 기록한 것은 state의 변경 때 발생되는 리렌더링과 별개로 동작
         다시 실행되는 조건은 [] (의존성) 안에 있는 것이 변경되었을 때만
     */
    useEffect(()=>{
        fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
            //위의 링크 들어가면 객체처럼 보이겠지만 string 임
            .then(res => res.json())
            .then((data:Post)=>{
                setPost(data);
                setLoading(false);
            })
    },[])
    return<>
    </>
}

export default Detail;
const API_KEY = '32ef0f875441c8893e405b3cc9a2624a';
const today = "20260423";
const yesterday = new Date(today);
const API_url = `http://www.kobis.or.kr/kobisopenapi/webservice/rest/boxoffice/searchDailyBoxOfficeList.json?key=${API_KEY}&targetDt=20260422`;
//일별 박스오피스 조회
export async function getMovieList()
{
    //fetch 호출 await 키워드사용
    const listResponse = await fetch(API_url);
    
    if(!listResponse.ok) throw new Error('목록을 가져올 수 없습니다.');
    
    const listData = await listResponse.json();
    console.log('list', listData);
    
    return listData.boxOfficeResult.dailyBoxOfficeList;
}

export async function getMovieByMovieCode(code)
{
    const detail_url = `http://www.kobis.or.kr/kobisopenapi/webservice/rest/movie/searchMovieInfo.json?key=${API_KEY}&movieCd=${code}`
    console.log(code);
    const listResponse = await fetch(detail_url);
    

    if(!listResponse.ok) throw new Error('목록을 가져올 수 없습니다.');

    const listData = await listResponse.json();
    console.log('list', listData);

    return listData.movieInfoResult.movieInfo;
}
//영화 코드를 전달하여 영화 상세 정보 조회

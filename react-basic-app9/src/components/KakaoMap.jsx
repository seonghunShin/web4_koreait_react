import { useEffect } from "react";
import { useRef } from "react";

function KakaoMap() {
    const mapRef = useRef(null);
    useEffect(() => {
        const mapOption = {
		    center: new kakao.maps.LatLng(35.1530, 129.0596), // 지도의 중심좌표
		    level: 4, // 지도의 확대 레벨
		    mapTypeId : kakao.maps.MapTypeId.ROADMAP // 지도종류
		};
        const map = new kakao.maps.Map(mapRef.current, mapOption);

        const marker = new kakao.maps.Marker({
            position: new kakao.maps.LatLng(35.1530, 129.0596),
            map: map // 마커를 표시할 지도 객체
        });
        // 마커에 클릭 이벤트를 등록한다(우클릭:rightclick)
        kakao.maps.event.addListener(marker, 'click', () => {
            alert('마커를 클릭했습니다!');
        });
    }, []);

  return (
    <div ref={mapRef} style={{width:"500px", height:"400px"}}>

    </div>
  );
}

export default KakaoMap;
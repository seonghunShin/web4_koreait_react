// userReducer
// action -> goddnl (장바구니 추가,삭제,수량증가,수량감소)
// dispatch -> 데이터를 함수로 보내주는
// state -> 상태가 관리되는 객체(장바구니)

// 상품 추가, 수량 증가, 수량 감소, 아이템 삭제, 장바구니 비우기
export const CART_ACTIONS = {
  ADD_ITEM: "ADD_ITEM",
  INCREASE_QUANTITY: "INCREASE_QUANTITY",
  DECREASE_QUANTITY: "DECREASE_QUANTITY",
  REMOVE_ITEM: "REMOVE_ITEM",
  CLEAR_CART: "CLEAR_CART",
};

// export function cartReducer(state 상태관리 주체, action dispatch에서 넘어온 데이터)
// state 상태관리 주체,
// dispatch에서 넘겨주는 데이터는 객체 형태로 설계할거임
// 0 "123" 같은 단수 데이터 타입도 보내줄 수 있습니다.
// 객체로 보내줄 것입니다.
// dispatch로 cartReducer에 넘겨줄 값은
// CART_ACTIONS을 선택 해야함
// CART_ACTIONS을 선택할 데이터가 담긴 type key
// 상품 추가 --> product 객체 넘어와야함
// 상품 제거 --> productId가 넘어와야함
// 통합해서 payload라는 key값에 부수적인 데이터

// 결론:
// {type: CART_ACTIONS.ADD_ITEM, payload : ~~}

// state는 기존 운영되던 cartItems 지금은 비어있음!
export function cartReducer(state, action) {
    // console.log(state); // 관리 대상(장바구니) 비어있음..
    // console.log(action); // dispatch가 보내준 데이터 상품정보, action정보가 담겨있음
  switch (action.type) {
    case CART_ACTIONS.ADD_ITEM:
        // 장바구니 추가 로직 작성
        const selectedProduct = action.payload;

        const existingItem = state.find(
            (item) => item.id === selectedProduct.id
        );

        if(existingItem) {
            // 장바구니에서 수량 1높여주면 됨
            return state.map((item) => 
                item.id === selectedProduct.id ? {/*수량을 1 높여줘야 한다.*/...item, quantity: item.quantity + 1} : item
            )
        }
        // 아니라면 장바구니에 새로운 아이템을 추가해주면 됨..
        return [
            ...state,
            {
                ...selectedProduct,
                quantity: 1
            }
        ]
    
    case CART_ACTIONS.INCREASE_QUANTITY:
        return state.map((item) =>
            item.id === action.payload ? {...item, quantity : item.quantity + 1} : item
        )
        
    case CART_ACTIONS.DECREASE_QUANTITY:
        return state.map((item) =>
            item.id === action.payload ? {...item, quantity : item.quantity - 1} : item
        ).filter((item) => item.quantity > 0)

    default:
      return state;
  }
}
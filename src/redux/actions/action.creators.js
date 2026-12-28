import axios from 'axios';
import actionTypes from './action.types';

export default function loadStocks() {
  return async (dispatch) => {
    try {
      const { data } = await axios('https://clothes-api.andygarcia.dev/stock');
      // Serve icons/logo locally: the original i.ibb.co host takes 3-5s per image
      if (data.resources) {
        Object.keys(data.resources).forEach((k) => {
          if (
            [
              'shirtsIcon',
              'hoodiesIcon',
              'trousersIcon',
              'accIcon',
              'cartIconPurple',
              'loginIcon',
              'priceTag'
            ].includes(k)
          ) {
            data.resources[k] = `/img/${k}.png`;
          }
        });
        data.resources.logo = '/img/logo.png';
      }
      dispatch({ type: actionTypes.LOAD_STOCK, payload: data });
    } catch (error) {
      // Surface a retry UI instead of an unhandled rejection / blank shop.
      dispatch({ type: actionTypes.LOAD_STOCK_ERROR });
    }
  };
}

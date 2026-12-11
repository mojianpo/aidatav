import { Base64 } from 'js-base64'
export default function (imagecolor) {
  let inner = `
  <svg width="69px" height="69px" viewBox="0 0 69 69" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
      <!-- Generator: Sketch 63 (92445) - https://sketch.com -->
      <title>红圈（内圆）</title>
      <desc>Created with Sketch.</desc>
      <g id="切图" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
          <g transform="translate(-930.000000, -199.000000)" id="红圈（内圆）">
              <g transform="translate(930.737587, 199.000000)">
                  <line x1="0.02" y1="31.25" x2="4.82" y2="31.64" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="2.77" y1="28.74" x2="5.14" y2="29.14" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="0.94" y1="25.71" x2="5.61" y2="26.88" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="4.04" y1="23.67" x2="6.32" y2="24.46" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="2.73" y1="20.37" x2="7.14" y2="22.31" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="6.16" y1="18.89" x2="8.27" y2="20.05" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="5.44" y1="15.44" x2="9.47" y2="18.08" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="9.05" y1="14.54" x2="10.94" y2="16.03" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="8.89" y1="11.01" x2="12.44" y2="14.27" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="12.6" y1="10.71" x2="14.22" y2="12.48" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="13.01" y1="7.19" x2="15.97" y2="10.99" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="16.71" y1="7.49" x2="18.03" y2="9.51" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="17.72" y1="4.11" x2="20.01" y2="8.34" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="21.33" y1="5.03" x2="22.29" y2="7.24" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="22.87" y1="1.86" x2="24.44" y2="6.42" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="26.28" y1="3.36" x2="26.86" y2="5.7" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="28.32" y1="0.47" x2="29.11" y2="5.22" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="31.43" y1="2.5" x2="31.62" y2="4.9" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="33.92" y1="2.48689958e-14" x2="33.92" y2="4.82" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="36.65" y1="2.54" x2="36.45" y2="4.94" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="39.52" y1="0.48" x2="38.74" y2="5.23" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="41.8" y1="3.41" x2="41.21" y2="5.75" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="44.98" y1="1.83" x2="43.42" y2="6.39" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="46.75" y1="5.1" x2="45.77" y2="7.3" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="50.13" y1="4.09" x2="47.84" y2="8.33" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="51.33" y1="7.62" x2="50" y2="9.63" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="54.83" y1="7.18" x2="51.87" y2="10.98" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="55.43" y1="10.85" x2="53.79" y2="12.62" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="58.97" y1="10.98" x2="55.42" y2="14.25" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="58.97" y1="14.7" x2="57.06" y2="16.17" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="62.45" y1="15.4" x2="58.42" y2="18.04" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="61.82" y1="19.08" x2="59.7" y2="20.22" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="65.1" y1="20.36" x2="60.69" y2="22.3" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="63.88" y1="23.88" x2="61.6" y2="24.65" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="66.93" y1="25.68" x2="62.26" y2="26.86" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="65.15" y1="28.94" x2="62.77" y2="29.33" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="67.88" y1="31.22" x2="63.08" y2="31.62" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="65.58" y1="34.15" x2="63.17" y2="34.14" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="67.85" y1="36.84" x2="63.05" y2="36.45" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="65.11" y1="39.36" x2="62.73" y2="38.95" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="66.94" y1="42.39" x2="62.26" y2="41.21" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="63.83" y1="44.42" x2="61.55" y2="43.63" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="65.14" y1="47.72" x2="60.73" y2="45.78" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="61.72" y1="49.2" x2="59.6" y2="48.05" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="62.44" y1="52.65" x2="58.41" y2="50.01" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="58.82" y1="53.55" x2="56.93" y2="52.06" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="58.98" y1="57.08" x2="55.44" y2="53.82" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="55.28" y1="57.38" x2="53.65" y2="55.61" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="54.86" y1="60.9" x2="51.9" y2="57.11" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="51.16" y1="60.6" x2="49.85" y2="58.58" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="50.16" y1="63.98" x2="47.86" y2="59.75" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="46.55" y1="63.06" x2="45.58" y2="60.85" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="45" y1="66.23" x2="43.43" y2="61.68" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="41.6" y1="64.73" x2="41.02" y2="62.39" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="39.55" y1="67.62" x2="38.76" y2="62.87" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="36.44" y1="65.59" x2="36.26" y2="63.19" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="33.95" y1="68.09" x2="33.95" y2="63.27" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="31.22" y1="65.55" x2="31.42" y2="63.15" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="28.35" y1="67.61" x2="29.14" y2="62.86" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="26.07" y1="64.68" x2="26.67" y2="62.34" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="22.89" y1="66.26" x2="24.45" y2="61.7" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="21.12" y1="62.99" x2="22.1" y2="60.79" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="17.74" y1="64" x2="20.04" y2="59.76" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="16.55" y1="60.47" x2="17.87" y2="58.46" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="13.05" y1="60.91" x2="16.01" y2="57.11" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="12.44" y1="57.24" x2="14.08" y2="55.47" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="8.91" y1="57.11" x2="12.45" y2="53.84" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="8.91" y1="53.39" x2="10.81" y2="51.92" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="5.43" y1="52.69" x2="9.45" y2="50.05" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="6.05" y1="49.01" x2="8.17" y2="47.87" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="2.77" y1="47.73" x2="7.18" y2="45.79" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="3.99" y1="44.21" x2="6.27" y2="43.44" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="0.95" y1="42.41" x2="5.62" y2="41.23" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="2.72" y1="39.15" x2="5.1" y2="38.76" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="-4.4408921e-16" y1="36.87" x2="4.8" y2="36.48" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <line x1="2.3" y1="33.94" x2="4.71" y2="33.95" id="路径" stroke="#666666" stroke-width="1.79"></line>
                  <path d="M32.54,59.27 C32.54,58.5023242 33.1623242,57.88 33.93,57.88 C34.6976758,57.88 35.32,58.5023242 35.32,59.27 C35.32,60.0376758 34.6976758,60.66 33.93,60.66 C33.1623242,60.66 32.54,60.0376758 32.54,59.27 L32.54,59.27 Z" id="路径" fill="${imagecolor}" fill-rule="nonzero"></path>
                  <path d="M26.06,10.04 C25.8718923,9.29861941 26.3181049,8.54456446 27.0585036,8.35262832 C27.7989023,8.16069219 28.5552529,8.60300247 28.7510123,9.34239949 C28.9467717,10.0817965 28.5083756,10.8404225 27.77,11.04 C27.4106233,11.1343549 27.0284787,11.081981 26.70774,10.8944145 C26.3870014,10.7068481 26.153979,10.3994752 26.06,10.04 L26.06,10.04 Z" id="路径" fill="${imagecolor}" fill-rule="nonzero"></path>
                  <path d="M39.12,58.82 C38.9318923,58.0786194 39.3781049,57.3245645 40.1185036,57.1326283 C40.8589023,56.9406922 41.6152529,57.3830025 41.8110123,58.1223995 C42.0067717,58.8617965 41.5683756,59.6204225 40.83,59.82 C40.4705145,59.9171663 40.0870736,59.8660258 39.7656194,59.6780409 C39.4441652,59.490056 39.2115821,59.1809485 39.12,58.82 L39.12,58.82 Z" id="路径" fill="${imagecolor}" fill-rule="nonzero"></path>
                  <path d="M20.12,12.89 C19.7361623,12.2217355 19.9667357,11.3688381 20.6350002,10.9850003 C21.3032646,10.6011624 22.156162,10.8317357 22.54,11.5 C22.9185993,12.166182 22.6913086,13.0129512 22.03,13.4 C21.7102499,13.5905914 21.3270642,13.6439249 20.9674208,13.5478945 C20.6077775,13.451864 20.3021818,13.2146151 20.12,12.89 L20.12,12.89 Z" id="路径" fill="${imagecolor}" fill-rule="nonzero"></path>
                  <path d="M45.35,56.59 C45.0672167,56.1028816 45.1063523,55.4932618 45.4491006,55.0463005 C45.791849,54.5993393 46.3704477,54.403402 46.9142475,54.5501416 C47.4580473,54.6968813 47.8595376,55.157287 47.9309145,55.7159963 C48.0022914,56.2747057 47.7294435,56.8212602 47.24,57.1 C46.5768212,57.4776826 45.7331616,57.2500285 45.35,56.59 L45.35,56.59 Z" id="路径" fill="${imagecolor}" fill-rule="nonzero"></path>
                  <circle id="椭圆形" fill="${imagecolor}" fill-rule="nonzero" cx="16.1" cy="16.21" r="1.39"></circle>
                  <circle id="椭圆形" fill="${imagecolor}" fill-rule="nonzero" cx="51.77" cy="51.88" r="1.39"></circle>
                  <path d="M11.4,22.64 C10.9105565,22.3612602 10.6377086,21.8147057 10.7090855,21.2559963 C10.7804624,20.697287 11.1819527,20.2368813 11.7257525,20.0901416 C12.2695523,19.943402 12.848151,20.1393393 13.1908994,20.5863005 C13.5336477,21.0332618 13.5727833,21.6428816 13.29,22.13 C13.1078073,22.4491214 12.805862,22.6823995 12.4510836,22.7781334 C12.0963052,22.8738672 11.7179961,22.8241499 11.4,22.64 L11.4,22.64 Z" id="路径" fill="${imagecolor}" fill-rule="nonzero"></path>
                  <path d="M55.09,47.82 C54.7681437,47.6378009 54.5328923,47.3340327 54.4370112,46.9768286 C54.3411301,46.6196244 54.3926445,46.2388823 54.58,45.92 C54.9639146,45.2555366 55.8136683,45.0279083 56.478327,45.4114847 C57.1429858,45.795061 57.3710464,46.6446988 56.9878084,47.3095526 C56.6045704,47.9744065 55.7550488,48.2028996 55.09,47.82 L55.09,47.82 Z" id="路径" fill="${imagecolor}" fill-rule="nonzero"></path>
                  <path d="M9.21,28.82 C8.46870766,28.6251698 8.02502063,27.867046 8.21820059,27.1253219 C8.41138055,26.3835978 9.16851497,25.9382246 9.91066718,26.1297533 C10.6528194,26.321282 11.0998765,27.0774234 10.91,27.82 C10.818276,28.1787179 10.5872243,28.4860161 10.2680852,28.6737449 C9.9489462,28.8614738 9.56809752,28.914117 9.21,28.82 L9.21,28.82 Z" id="路径" fill="${imagecolor}" fill-rule="nonzero"></path>
                  <path d="M57.94,41.92 C57.2016244,41.7204225 56.7632283,40.9617965 56.9589877,40.2223995 C57.1547471,39.4830025 57.9110977,39.0406922 58.6514964,39.2326283 C59.3918951,39.4245645 59.8381077,40.1786194 59.65,40.92 C59.5584179,41.2809485 59.3258348,41.590056 59.0043806,41.7780409 C58.6829264,41.9660258 58.2994855,42.0171663 57.94,41.92 L57.94,41.92 Z" id="路径" fill="${imagecolor}" fill-rule="nonzero"></path>
                  <path d="M8.71,35.44 C8.14195316,35.4440432 7.62777292,35.1044351 7.40851895,34.5803919 C7.18926499,34.0563487 7.30840602,33.4517659 7.71008597,33.050086 C8.11176591,32.648406 8.71634874,32.529265 9.24039192,32.748519 C9.7644351,32.9677729 10.1040432,33.4819532 10.1,34.05 C10.1,34.4186509 9.95355399,34.7722029 9.69287843,35.0328784 C9.43220286,35.293554 9.07865092,35.44 8.71,35.44 L8.71,35.44 Z" id="路径" fill="${imagecolor}" fill-rule="nonzero"></path>
                  <path d="M9.93,41.92 C9.18861941,42.1081077 8.43456446,41.6618951 8.24262832,40.9214964 C8.05069219,40.1810977 8.49300247,39.4247471 9.23239949,39.2289877 C9.97179651,39.0332283 10.7304225,39.4716244 10.93,40.21 C11.0271663,40.5694855 10.9760258,40.9529264 10.7880409,41.2743806 C10.600056,41.5958348 10.2909485,41.8284179 9.93,41.92 L9.93,41.92 Z" id="路径" fill="${imagecolor}" fill-rule="nonzero"></path>
                  <path d="M12.79,47.82 C12.3044166,48.1036108 11.6957877,48.0667031 11.2480333,47.726494 C10.8002788,47.3862849 10.6016215,46.8098071 10.7447333,46.2659824 C10.887845,45.7221577 11.344528,45.3181379 11.9017436,45.2423947 C12.4589592,45.1666514 13.0069172,45.4341087 13.29,45.92 C13.4781757,46.2376617 13.5312111,46.6174816 13.4372486,46.9745391 C13.3432861,47.3315966 13.1101625,47.6361115 12.79,47.82 L12.79,47.82 Z" id="路径" fill="${imagecolor}" fill-rule="nonzero"></path>
                  <circle id="椭圆形" fill="${imagecolor}" fill-rule="nonzero" cx="16.1" cy="51.88" r="1.39"></circle>
                  <path d="M22.54,56.59 C22.156162,57.255503 21.3055032,57.4838376 20.6400001,57.0999998 C19.9744971,56.7161619 19.7461623,55.8655031 20.13,55.2 C20.3121991,54.8781437 20.6159673,54.6428923 20.9731714,54.5470112 C21.3303756,54.4511301 21.7111177,54.5026445 22.03,54.69 C22.6913086,55.0770488 22.9185993,55.923818 22.54,56.59 L22.54,56.59 Z" id="路径" fill="${imagecolor}" fill-rule="nonzero"></path>
                  <path d="M28.75,58.82 C28.5551698,59.5612923 27.797046,60.0049794 27.0553219,59.8117994 C26.3135978,59.6186194 25.8682246,58.861485 26.0597533,58.1193328 C26.251282,57.3771806 27.0074234,56.9301235 27.75,57.12 C28.1087179,57.211724 28.4160161,57.4427757 28.6037449,57.7619148 C28.7914738,58.0810538 28.844117,58.4619025 28.75,58.82 L28.75,58.82 Z" id="路径" fill="${imagecolor}" fill-rule="nonzero"></path>
                  <circle id="椭圆形" fill="#424242" fill-rule="nonzero" cx="33.94" cy="8.82" r="1.39"></circle>
                  <path d="M59.16,35.44 C58.5910956,35.4481139 58.0738631,35.1111214 57.8514423,34.5874354 C57.6290216,34.0637494 57.7456558,33.45754 58.1465179,33.0537731 C58.5473799,32.6500063 59.1527314,32.5289982 59.6780097,32.7476321 C60.203288,32.9662659 60.5440062,33.4810519 60.54,34.05 C60.5400349,34.8137875 59.9237677,35.4345051 59.16,35.44 L59.16,35.44 Z" id="路径" fill="#424242" fill-rule="nonzero"></path>
                  <path d="M58.66,28.82 C57.9174234,29.0098765 57.161282,28.5628194 56.9697533,27.8206672 C56.7782246,27.078515 57.2235978,26.3213806 57.9653219,26.1282006 C58.707046,25.9350206 59.4651698,26.3787077 59.66,27.12 C59.8501444,27.8651398 59.4036628,28.6241585 58.66,28.82 L58.66,28.82 Z" id="路径" fill="#424242" fill-rule="nonzero"></path>
                  <path d="M56.48,22.64 C55.813818,23.0185993 54.9670488,22.7913086 54.58,22.13 C54.3317003,21.699495 54.3319337,21.1692256 54.5806122,20.7389392 C54.8292907,20.3086529 55.2886341,20.0437204 55.7856123,20.043939 C56.2825905,20.044158 56.7417005,20.3094949 56.99,20.74 C57.3685993,21.406182 57.1413086,22.2529512 56.48,22.64 L56.48,22.64 Z" id="路径" fill="#424242" fill-rule="nonzero"></path>
                  <circle id="椭圆形" fill="#424242" fill-rule="nonzero" cx="51.77" cy="16.21" r="1.39"></circle>
                  <path d="M47.75,12.89 C47.4712602,13.3794435 46.9247057,13.6522914 46.3659963,13.5809145 C45.807287,13.5095376 45.3468813,13.1080473 45.2001416,12.5642475 C45.053402,12.0204477 45.2493393,11.441849 45.6963005,11.0991006 C46.1432618,10.7563523 46.7528816,10.7172167 47.24,11 C47.5591214,11.1821927 47.7923995,11.484138 47.8881334,11.8389164 C47.9838672,12.1936948 47.9341499,12.5720039 47.75,12.89 Z" id="路径" fill="#424242" fill-rule="nonzero"></path>
                  <path d="M41.81,10.04 C41.6151698,10.7812923 40.857046,11.2249794 40.1153219,11.0317994 C39.3735978,10.8386194 38.9282246,10.081485 39.1197533,9.33933282 C39.311282,8.59718061 40.0674234,8.15012347 40.81,8.34 C41.1687179,8.43172402 41.4760161,8.66277572 41.6637449,8.98191476 C41.8514738,9.3010538 41.904117,9.68190248 41.81,10.04 L41.81,10.04 Z" id="路径" fill="#424242" fill-rule="nonzero"></path>
              </g>
          </g>
      </g>
  </svg>`
  let outer = `
  <svg width="89px" height="85px" viewBox="0 0 89 85" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
      <!-- Generator: Sketch 63 (92445) - https://sketch.com -->
      <title>红圈（外圆）</title>
      <desc>Created with Sketch.</desc>
      <g id="切图" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
          <g transform="translate(-920.000000, -293.000000)" id="红圈（外圆）">
              <g transform="translate(921.000000, 292.820000)">
                  <g id="编组" opacity="0.5" transform="translate(4.277587, 0.000000)" stroke="#FFFFFF" stroke-width="0.5">
                      <path d="M62.86,72 C59.520227,74.490859 55.8077607,76.4382163 51.86,77.77 L52.45,79.77 C38.8767679,84.2603799 23.9492732,81.4824694 12.9,72.41 L15.71,69.3 C18.2225112,71.3442559 20.9887724,73.0551028 23.94,74.39" id="路径" stroke-linecap="round" stroke-linejoin="round"></path>
                      <path d="M69,69.39 C79.1527181,59.0444703 83.1965204,44.164515 79.6766235,30.1032919 C76.1567265,16.0420688 65.5794364,4.82216056 51.75,0.48 L51.14,2.48 C43.4253427,0.0599113169 35.1546573,0.0599113169 27.44,2.48 L26.81,0.48 C14.6164097,4.31519383 4.85389354,13.5285915 0.32,25.48 L2.18,26.48 C6.02342447,16.1931334 13.9443883,7.95012037 24.07,3.7" id="路径"></path>
                  </g>
                  <text id="[" fill="${imagecolor}" opacity="0.5" transform="translate(14.652587, 67.695000) rotate(-133.781125) translate(-14.652587, -67.695000) "  font-size="1.74" font-weight="normal">
                      <tspan x="14.153964" y="68.1991307">[</tspan>
                  </text>
                  <text id="[" fill="${imagecolor}" opacity="0.5" transform="translate(13.621814, 66.566586) rotate(-131.480000) translate(-13.621814, -66.566586) "  font-size="1.74" font-weight="normal">
                      <tspan x="13.1218143" y="67.0665858">[</tspan>
                  </text>
                  <text id="J" fill="${imagecolor}" opacity="0.5" transform="translate(12.172587, 64.805000) rotate(-128.125182) translate(-12.172587, -64.805000) "  font-size="1.74" font-weight="normal">
                      <tspan x="11.6704666" y="65.2986385">J</tspan>
                  </text>
                  <text id="A" fill="${imagecolor}" opacity="0.5" transform="translate(11.203233, 63.518863) rotate(-126.230000) translate(-11.203233, -63.518863) "  font-size="1.74" font-weight="normal">
                      <tspan x="10.2032335" y="64.0188631">A</tspan>
                  </text>
                  <text id="N" fill="${imagecolor}" opacity="0.5" transform="translate(10.431773, 62.394302) rotate(-124.220000) translate(-10.431773, -62.394302) "  font-size="1.74" font-weight="normal">
                      <tspan x="9.43177288" y="62.8943017">N</tspan>
                  </text>
                  <text id="U" fill="${imagecolor}" opacity="0.5" transform="translate(9.652019, 61.179578) rotate(-122.160000) translate(-9.652019, -61.179578) "  font-size="1.74" font-weight="normal">
                      <tspan x="8.6520192" y="61.6795777">U</tspan>
                  </text>
                  <text id="A" fill="${imagecolor}" opacity="0.5" transform="translate(8.917587, 59.930000) rotate(-120.173520) translate(-8.917587, -59.930000) "  font-size="1.74" font-weight="normal">
                      <tspan x="7.92280068" y="60.4378204">A</tspan>
                  </text>
                  <text id="R" fill="${imagecolor}" opacity="0.5" transform="translate(8.277587, 58.755000) rotate(-118.106270) translate(-8.277587, -58.755000) "  font-size="1.74" font-weight="normal">
                      <tspan x="7.27993985" y="59.2585292">R</tspan>
                  </text>
                  <text id="Y" fill="${imagecolor}" opacity="0.5" transform="translate(7.647216, 57.503805) rotate(-116.220000) translate(-7.647216, -57.503805) "  font-size="1.74" font-weight="normal">
                      <tspan x="6.64721596" y="58.0038053">Y</tspan>
                  </text>
                  <text id="F" fill="${imagecolor}" opacity="0.5" transform="translate(6.221245, 54.146901) rotate(-111.090000) translate(-6.221245, -54.146901) "  font-size="1.74" font-weight="normal">
                      <tspan x="5.22124494" y="54.6469006">F</tspan>
                  </text>
                  <text id="E" fill="${imagecolor}" opacity="0.5" transform="translate(5.825308, 53.021316) rotate(-109.290000) translate(-5.825308, -53.021316) "  font-size="1.74" font-weight="normal">
                      <tspan x="4.82530811" y="53.5213162">E</tspan>
                  </text>
                  <text id="B" fill="${imagecolor}" opacity="0.5" transform="translate(5.421988, 51.784738) rotate(-107.360000) translate(-5.421988, -51.784738) "  font-size="1.74" font-weight="normal">
                      <tspan x="4.42198812" y="52.2847384">B</tspan>
                  </text>
                  <text id="R" fill="${imagecolor}" opacity="0.5" transform="translate(5.050273, 50.458422) rotate(-105.380000) translate(-5.050273, -50.458422) "  font-size="1.74" font-weight="normal">
                      <tspan x="4.0502735" y="50.9584217">R</tspan>
                  </text>
                  <text id="U" fill="${imagecolor}" opacity="0.5" transform="translate(4.722587, 49.095000) rotate(-103.339249) translate(-4.722587, -49.095000) "  font-size="1.74" font-weight="normal">
                      <tspan x="3.72569191" y="49.5996572">U</tspan>
                  </text>
                  <text id="A" fill="${imagecolor}" opacity="0.5" transform="translate(4.417587, 47.700000) rotate(-101.534621) translate(-4.417587, -47.700000) "  font-size="1.74" font-weight="normal">
                      <tspan x="3.41738711" y="48.1997">A</tspan>
                  </text>
                  <text id="R" fill="${imagecolor}" opacity="0.5" transform="translate(4.192714, 46.333832) rotate(-99.290000) translate(-4.192714, -46.333832) "  font-size="1.74" font-weight="normal">
                      <tspan x="3.19271355" y="46.8338319">R</tspan>
                  </text>
                  <text id="Y" fill="${imagecolor}" opacity="0.5" transform="translate(4.014413, 44.981747) rotate(-97.310000) translate(-4.014413, -44.981747) "  font-size="1.74" font-weight="normal">
                      <tspan x="3.01441324" y="45.4817466">Y</tspan>
                  </text>
                  <text id="M" fill="${imagecolor}" opacity="0.5" transform="translate(3.746080, 41.346384) rotate(-91.820000) translate(-3.746080, -41.346384) "  font-size="1.74" font-weight="normal">
                      <tspan x="2.74607967" y="41.8463843">M</tspan>
                  </text>
                  <text id="A" fill="${imagecolor}" opacity="0.5" transform="translate(3.747587, 39.595000) rotate(-89.427061) translate(-3.747587, -39.595000) "  font-size="1.74" font-weight="normal">
                      <tspan x="2.74753709" y="40.094925">A</tspan>
                  </text>
                  <text id="R" fill="${imagecolor}" opacity="0.5" transform="translate(3.789011, 38.240339) rotate(-87.650000) translate(-3.789011, -38.240339) "  font-size="1.74" font-weight="normal">
                      <tspan x="2.78901133" y="38.7403391">R</tspan>
                  </text>
                  <text id="C" fill="${imagecolor}" opacity="0.5" transform="translate(3.886645, 36.850227) rotate(-85.000000) translate(-3.886645, -36.850227) "  font-size="1.74" font-weight="normal">
                      <tspan x="2.88664548" y="37.3502274">C</tspan>
                  </text>
                  <text id="H" fill="${imagecolor}" opacity="0.5" transform="translate(4.032587, 35.425000) rotate(-83.659808) translate(-4.032587, -35.425000) "  font-size="1.74" font-weight="normal">
                      <tspan x="3.03649472" y="35.9308615">H</tspan>
                  </text>
                  <text id="A" fill="${imagecolor}" opacity="0.5" transform="translate(4.649443, 31.739735) rotate(-78.370000) translate(-4.649443, -31.739735) "  font-size="1.74" font-weight="normal">
                      <tspan x="3.64944297" y="32.2397348">A</tspan>
                  </text>
                  <text id="P" fill="${imagecolor}" opacity="0.5" transform="translate(4.956178, 30.400599) rotate(-76.430000) translate(-4.956178, -30.400599) "  font-size="1.74" font-weight="normal">
                      <tspan x="3.95617826" y="30.9005994">P</tspan>
                  </text>
                  <text id="R" fill="${imagecolor}" opacity="0.5" transform="translate(5.303010, 29.142750) rotate(-74.500000) translate(-5.303010, -29.142750) "  font-size="1.74" font-weight="normal">
                      <tspan x="4.30301024" y="29.6427504">R</tspan>
                  </text>
                  <text id="I" fill="${imagecolor}" opacity="0.5" transform="translate(5.565403, 28.275778) rotate(-73.020000) translate(-5.565403, -28.275778) "  font-size="1.74" font-weight="normal">
                      <tspan x="5.06540265" y="28.7757777">I</tspan>
                  </text>
                  <text id="L" fill="${imagecolor}" opacity="0.5" transform="translate(5.906481, 27.223634) rotate(-71.720000) translate(-5.906481, -27.223634) "  font-size="1.74" font-weight="normal">
                      <tspan x="4.9064806" y="27.7236345">L</tspan>
                  </text>
                  <text id="M" fill="#CECECE" transform="translate(76.940684, 25.158356) rotate(65.220000) translate(-76.940684, -25.158356) "  font-size="1.74" font-weight="normal">
                      <tspan x="75.9406842" y="25.6583562">M</tspan>
                  </text>
                  <text id="A" fill="#CECECE" transform="translate(77.620418, 26.754599) rotate(67.640000) translate(-77.620418, -26.754599) "  font-size="1.74" font-weight="normal">
                      <tspan x="76.6204178" y="27.2545994">A</tspan>
                  </text>
                  <text id="Y" fill="#CECECE" transform="translate(78.083334, 27.974563) rotate(69.710000) translate(-78.083334, -27.974563) "  font-size="1.74" font-weight="normal">
                      <tspan x="77.0833338" y="28.4745635">Y</tspan>
                  </text>
                  <text id="J" fill="#CECECE" transform="translate(78.767170, 30.090759) rotate(73.810000) translate(-78.767170, -30.090759) "  font-size="1.74" font-weight="normal">
                      <tspan x="78.26717" y="30.5907594">J</tspan>
                  </text>
                  <text id="U" fill="#CECECE" transform="translate(79.159537, 31.555133) rotate(75.670000) translate(-79.159537, -31.555133) "  font-size="1.74" font-weight="normal">
                      <tspan x="78.1595366" y="32.0551331">U</tspan>
                  </text>
                  <text id="N" fill="#CECECE" transform="translate(79.447772, 32.861631) rotate(77.790000) translate(-79.447772, -32.861631) "  font-size="1.74" font-weight="normal">
                      <tspan x="78.447772" y="33.3616313">N</tspan>
                  </text>
                  <text id="E" fill="#CECECE" transform="translate(79.696613, 34.205770) rotate(79.810000) translate(-79.696613, -34.205770) "  font-size="1.74" font-weight="normal">
                      <tspan x="78.6966133" y="34.70577">E</tspan>
                  </text>
                  <text id="J" fill="#CECECE" transform="translate(80.050925, 36.962531) rotate(84.790000) translate(-80.050925, -36.962531) "  font-size="1.74" font-weight="normal">
                      <tspan x="79.5509246" y="37.4625311">J</tspan>
                  </text>
                  <text id="U" fill="#CECECE" transform="translate(80.154830, 38.499268) rotate(86.670000) translate(-80.154830, -38.499268) "  font-size="1.74" font-weight="normal">
                      <tspan x="79.1548296" y="38.9992682">U</tspan>
                  </text>
                  <text id="L" fill="#CECECE" transform="translate(80.201870, 39.837485) rotate(88.600000) translate(-80.201870, -39.837485) "  font-size="1.74" font-weight="normal">
                      <tspan x="79.20187" y="40.3374854">L</tspan>
                  </text>
                  <text id="Y" fill="#CECECE" transform="translate(80.189367, 40.974068) rotate(90.470000) translate(-80.189367, -40.974068) "  font-size="1.74" font-weight="normal">
                      <tspan x="79.1893673" y="41.4740678">Y</tspan>
                  </text>
                  <text id="A" fill="#CECECE" transform="translate(79.976889, 44.284298) rotate(95.640000) translate(-79.976889, -44.284298) "  font-size="1.74" font-weight="normal">
                      <tspan x="78.9768889" y="44.7842979">A</tspan>
                  </text>
                  <text id="U" fill="#CECECE" transform="translate(79.819093, 45.537976) rotate(97.700000) translate(-79.819093, -45.537976) "  font-size="1.74" font-weight="normal">
                      <tspan x="78.8190925" y="46.0379763">U</tspan>
                  </text>
                  <text id="G" fill="#CECECE" transform="translate(79.598587, 46.890962) rotate(99.880000) translate(-79.598587, -46.890962) "  font-size="1.74" font-weight="normal">
                      <tspan x="78.5985865" y="47.3909619">G</tspan>
                  </text>
                  <text id="U" fill="#CECECE" transform="translate(79.317587, 48.265000) rotate(102.094757) translate(-79.317587, -48.265000) "  font-size="1.74" font-weight="normal">
                      <tspan x="78.3153396" y="48.7616288">U</tspan>
                  </text>
                  <text id="S" fill="#CECECE" transform="translate(78.992587, 49.590000) rotate(103.897176) translate(-78.992587, -49.590000) "  font-size="1.74" font-weight="normal">
                      <tspan x="77.9933374" y="50.0911254">S</tspan>
                  </text>
                  <text id="T" fill="#CECECE" transform="translate(78.663348, 50.768937) rotate(105.960000) translate(-78.663348, -50.768937) "  font-size="1.74" font-weight="normal">
                      <tspan x="77.6633478" y="51.268937">T</tspan>
                  </text>
                  <text id="S" fill="#CECECE" transform="translate(77.594261, 53.832933) rotate(111.090000) translate(-77.594261, -53.832933) "  font-size="1.74" font-weight="normal">
                      <tspan x="76.5942613" y="54.3329333">S</tspan>
                  </text>
                  <text id="E" fill="#CECECE" transform="translate(77.116719, 54.955895) rotate(113.020000) translate(-77.116719, -54.955895) "  font-size="1.74" font-weight="normal">
                      <tspan x="76.1167189" y="55.4558946">E</tspan>
                  </text>
                  <text id="P" fill="#CECECE" transform="translate(76.609098, 56.057590) rotate(114.950000) translate(-76.609098, -56.057590) "  font-size="1.74" font-weight="normal">
                      <tspan x="75.609098" y="56.5575898">P</tspan>
                  </text>
                  <text id="T" fill="#CECECE" transform="translate(76.062027, 57.148020) rotate(116.850000) translate(-76.062027, -57.148020) "  font-size="1.74" font-weight="normal">
                      <tspan x="75.0620268" y="57.6480202">T</tspan>
                  </text>
                  <text id="E" fill="#CECECE" transform="translate(75.497587, 58.200000) rotate(118.610460) translate(-75.497587, -58.200000) "  font-size="1.74" font-weight="normal">
                      <tspan x="74.49519" y="58.6964043">E</tspan>
                  </text>
                  <text id="M" fill="#CECECE" transform="translate(74.859771, 59.274580) rotate(121.070000) translate(-74.859771, -59.274580) "  font-size="1.74" font-weight="normal">
                      <tspan x="73.8597709" y="59.7745799">M</tspan>
                  </text>
                  <text id="B" fill="#CECECE" transform="translate(73.974530, 60.660088) rotate(123.400000) translate(-73.974530, -60.660088) "  font-size="1.74" font-weight="normal">
                      <tspan x="72.9745303" y="61.1600882">B</tspan>
                  </text>
                  <text id="E" fill="#CECECE" transform="translate(73.236448, 61.714858) rotate(125.370000) translate(-73.236448, -61.714858) "  font-size="1.74" font-weight="normal">
                      <tspan x="72.2364483" y="62.2148581">E</tspan>
                  </text>
                  <text id="R" fill="#CECECE" transform="translate(72.492587, 62.685000) rotate(127.673593) translate(-72.492587, -62.685000) "  font-size="1.74" font-weight="normal">
                      <tspan x="71.4944889" y="63.1878527">R</tspan>
                  </text>
                  <text id="O" fill="#CECECE" transform="translate(70.327260, 65.214103) rotate(132.680000) translate(-70.327260, -65.214103) "  font-size="1.74" font-weight="normal">
                      <tspan x="69.3272596" y="65.7141028">O</tspan>
                  </text>
                  <text id="C" fill="#CECECE" transform="translate(69.305700, 66.271214) rotate(134.910000) translate(-69.305700, -66.271214) "  font-size="1.74" font-weight="normal">
                      <tspan x="68.3057002" y="66.7712142">C</tspan>
                  </text>
                  <text id="T" fill="#CECECE" transform="translate(68.307587, 67.205000) rotate(137.030914) translate(-68.307587, -67.205000) "  font-size="1.74" font-weight="normal">
                      <tspan x="67.3099399" y="67.7085292">T</tspan>
                  </text>
                  <text id="O" fill="#CECECE" transform="translate(67.401989, 68.013860) rotate(138.940000) translate(-67.401989, -68.013860) "  font-size="1.74" font-weight="normal">
                      <tspan x="66.4019894" y="68.5138601">O</tspan>
                  </text>
                  <text id="B" fill="#CECECE" transform="translate(66.283858, 68.927328) rotate(141.070000) translate(-66.283858, -68.927328) "  font-size="1.74" font-weight="normal">
                      <tspan x="65.2838581" y="69.4273276">B</tspan>
                  </text>
                  <text id="E" fill="#CECECE" transform="translate(65.269684, 69.701046) rotate(143.010000) translate(-65.269684, -69.701046) "  font-size="1.74" font-weight="normal">
                      <tspan x="64.2696844" y="70.2010459">E</tspan>
                  </text>
                  <text id="R" fill="#CECECE" transform="translate(64.265223, 70.413152) rotate(145.000000) translate(-64.265223, -70.413152) "  font-size="1.74" font-weight="normal">
                      <tspan x="63.2652233" y="70.9131525">R</tspan>
                  </text>
                  <text id="N" fill="#CECECE" transform="translate(61.395387, 72.178907) rotate(150.380000) translate(-61.395387, -72.178907) "  font-size="1.74" font-weight="normal">
                      <tspan x="60.3953873" y="72.6789066">N</tspan>
                  </text>
                  <text id="O" fill="#CECECE" transform="translate(60.189872, 72.824107) rotate(152.600000) translate(-60.189872, -72.824107) "  font-size="1.74" font-weight="normal">
                      <tspan x="59.1898716" y="73.3241075">O</tspan>
                  </text>
                  <text id="V" fill="#CECECE" transform="translate(58.907337, 73.439520) rotate(154.690000) translate(-58.907337, -73.439520) "  font-size="1.74" font-weight="normal">
                      <tspan x="57.907337" y="73.9395196">V</tspan>
                  </text>
                  <text id="E" fill="#CECECE" transform="translate(57.777587, 73.940000) rotate(156.501434) translate(-57.777587, -73.940000) "  font-size="1.74" font-weight="normal">
                      <tspan x="56.7743922" y="74.4352077">E</tspan>
                  </text>
                  <text id="M" fill="#CECECE" transform="translate(56.634344, 74.396211) rotate(158.920000) translate(-56.634344, -74.396211) "  font-size="1.74" font-weight="normal">
                      <tspan x="55.6343435" y="74.8962107">M</tspan>
                  </text>
                  <text id="B" fill="#CECECE" transform="translate(55.081515, 74.945042) rotate(161.240000) translate(-55.081515, -74.945042) "  font-size="1.74" font-weight="normal">
                      <tspan x="54.0815154" y="75.4450417">B</tspan>
                  </text>
                  <text id="E" fill="#CECECE" transform="translate(53.854783, 75.317692) rotate(163.200000) translate(-53.854783, -75.317692) "  font-size="1.74" font-weight="normal">
                      <tspan x="52.8547835" y="75.8176915">E</tspan>
                  </text>
                  <text id="R" fill="#CECECE" transform="translate(52.658616, 75.639004) rotate(165.190000) translate(-52.658616, -75.639004) "  font-size="1.74" font-weight="normal">
                      <tspan x="51.6586155" y="76.1390039">R</tspan>
                  </text>
                  <text id="D" fill="#CECECE" transform="translate(49.367587, 76.305000) rotate(170.819458) translate(-49.367587, -76.305000) "  font-size="1.74" font-weight="normal">
                      <tspan x="48.3647411" y="76.8007311">D</tspan>
                  </text>
                  <text id="E" fill="#CECECE" transform="translate(48.061624, 76.496572) rotate(172.480000) translate(-48.061624, -76.496572) "  font-size="1.74" font-weight="normal">
                      <tspan x="47.061624" y="76.9965719">E</tspan>
                  </text>
                  <text id="C" fill="#CECECE" transform="translate(46.839700, 76.612882) rotate(174.540000) translate(-46.839700, -76.612882) "  font-size="1.74" font-weight="normal">
                      <tspan x="45.8396996" y="77.1128822">C</tspan>
                  </text>
                  <text id="E" fill="#CECECE" transform="translate(45.449098, 76.708595) rotate(176.590000) translate(-45.449098, -76.708595) "  font-size="1.74" font-weight="normal">
                      <tspan x="44.4490979" y="77.2085953">E</tspan>
                  </text>
                  <text id="M" fill="#CECECE" transform="translate(44.238187, 76.740660) rotate(178.810000) translate(-44.238187, -76.740660) "  font-size="1.74" font-weight="normal">
                      <tspan x="43.2381867" y="77.2406601">M</tspan>
                  </text>
                  <text id="B" fill="#CECECE" transform="translate(42.578005, 76.730358) rotate(-178.880000) translate(-42.578005, -76.730358) "  font-size="1.74" font-weight="normal">
                      <tspan x="41.5780049" y="77.230358">B</tspan>
                  </text>
                  <text id="E" fill="#CECECE" transform="translate(41.292166, 76.675547) rotate(-176.920000) translate(-41.292166, -76.675547) "  font-size="1.74" font-weight="normal">
                      <tspan x="40.2921665" y="77.1755475">E</tspan>
                  </text>
                  <text id="R" fill="#CECECE" transform="translate(40.062587, 76.570000) rotate(-174.857235) translate(-40.062587, -76.570000) "  font-size="1.74" font-weight="normal">
                      <tspan x="39.0585453" y="77.0639373">R</tspan>
                  </text>
                  <path d="M6.56758709,17.21 C-0.549119502,28.7127888 -1.96582738,42.8540422 2.72758709,55.54" id="路径" stroke="${imagecolor}"></path>
                  <path d="M27.2775871,80.81 C39.8278668,85.8516775 53.9995515,84.8412582 65.7075871,78.07" id="路径" stroke="#FFFFFF" stroke-width="0.5" opacity="0.5"></path>
                  <path d="M86.2775871,50.43 C89.2689922,37.9462545 86.6135217,24.778632 79.0175871,14.43" id="路径" stroke="${imagecolor}"></path>
                  <path d="M2.27758709,54.23 C2.41758709,54.67 2.57758709,55.11 2.73758709,55.54" id="路径" stroke="#FFFFFF" stroke-linecap="round" stroke-linejoin="round"></path>
                  <path d="M6.56758709,17.21 C6.32758709,17.6 6.08758709,17.99 5.86758709,18.38" id="路径" stroke="#FFFFFF" stroke-linecap="round" stroke-linejoin="round"></path>
                  <path d="M64.1975871,78.91 C64.7175871,78.6366667 65.2275871,78.3566667 65.7275871,78.07" id="路径" stroke="${imagecolor}" stroke-width="0.5" stroke-linecap="round" stroke-linejoin="round"></path>
                  <line x1="27.2775871" y1="80.81" x2="28.5475871" y2="81.3" id="路径" stroke="${imagecolor}" stroke-width="0.5" stroke-linecap="round" stroke-linejoin="round"></line>
                  <line x1="79.6675871" y1="15.45" x2="78.9675871" y2="14.45" id="路径" stroke="#FFFFFF" stroke-linecap="round" stroke-linejoin="round"></line>
                  <path d="M86.2775871,50.43 C86.3875871,49.97 86.4875871,49.52 86.5875871,49.06" id="路径" stroke="#FFFFFF" stroke-linecap="round" stroke-linejoin="round"></path>
                  <path d="M55.4375871,2.49 C47.7229298,0.0699113169 39.4522444,0.0699113169 31.7375871,2.49" id="路径" stroke="#CECECE" stroke-width="0.5" stroke-linecap="round" stroke-linejoin="round"></path>
                  <path d="M73.2775871,69.39 C75.069016,67.5656345 76.6891501,65.5806354 78.1175871,63.46" id="路径" stroke="#FFFFFF" stroke-width="0.5" stroke-linecap="round" stroke-linejoin="round"></path>
                  <path d="M18.6475871,68.44 C2.87157321,54.8344652 1.11205227,31.0160139 14.7175871,15.24 C28.3231219,-0.536013879 52.1415732,-2.29553481 67.9175871,11.31" id="路径" stroke="${imagecolor}" stroke-linecap="round" stroke-linejoin="round"></path>
              </g>
          </g>
      </g>
  </svg>`
  return ['data:image/svg+xml;base64,' + Base64.encode(inner), 'data:image/svg+xml;base64,' + Base64.encode(outer)]
}

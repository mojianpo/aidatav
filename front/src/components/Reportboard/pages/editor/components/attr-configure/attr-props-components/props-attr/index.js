import Text from './text'
import imageSrc from './imageSrc'
import imageSrcList from './imageSrcList'
import Url from './url'
import musicSrc from './musicSrc'
// import Yibiaoban from './yibiaoban'
import svgSrc from './svgSrc'
import titlebgSrc from './titlebgSrc'
import daojishi from './daojishi'
import weather from './weather'
import clock from './clock'
import frameimg from './frameimg'
export default {
  [Text.name]: Text,
  [imageSrc.name]: imageSrc,
  [Url.name]: Url,
  [musicSrc.name]: musicSrc,
  [imageSrcList.name]: imageSrcList,
  // [Yibiaoban.name]: Yibiaoban,
  [svgSrc.name]: svgSrc,
  [titlebgSrc.name]: titlebgSrc,
  [daojishi.name]: daojishi,
  [weather.name]: weather,
  [clock.name]: clock,
  [frameimg.name]: frameimg
}

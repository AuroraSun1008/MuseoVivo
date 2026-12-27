# 近现代艺术家与跨馆作品索引

[索引文件](../assets/library/artist-sources-modern.json)收录 28 位同行者的馆方资料。每条记录显示题名、年代、媒材和来源，点击后在原馆查看。索引不含图片、缩略图或色卡，也不代表站点获得了图像授权。每一条指向一件馆藏记录。同一件作品可能有多种版次、不同材质或多个合作者，完整署名以原馆为准。

## 选取依据

| 馆方数据 | 采用方法 |
| --- | --- |
| [纽约现代艺术博物馆](https://github.com/MuseumofModernArt/collection) | 核对 Artists.csv 中的艺术家编号，按 Artworks.csv 里的创作者编号匹配。仅保留原表带有作品页地址的记录。 |
| [泰特美术馆](https://github.com/tategallery/collection) | 根据作者编号与角色取用历史版作品表。雕塑家亨利·摩尔的编号是 1659，排除同名画家。 |
| [纽约大都会艺术博物馆](https://github.com/metmuseum/openaccess) | 按署名顺序核对创作角色和限定语，排除仿作、画派、模特和过往归属等。亨利·摩尔另核对出生年。无标题记录显示器类与馆藏号。 |
| [美国国家美术馆](https://github.com/NationalGalleryOfArt/opendata) | 根据艺术家编号连接作品关系表与作品表，保留已入藏的创作或合作记录，排除旧藏、捐赠、仿作与虚拟记录。 |
| [芝加哥艺术博物馆](https://api.artic.edu/docs/) | 按主创编号分页查询并复核返回的编号。 |
| [克利夫兰艺术博物馆](https://openaccess-api.clevelandart.org/) | 按姓名查询，再核对创作者编号、角色和署名限定词。 |
| [卡米耶·克洛岱尔博物馆](https://www.museecamilleclaudel.fr/en/artistes/claudel-camille) | 逐页核对作者、日期和媒材。保留[火焰釉炻器](https://www.museecamilleclaudel.fr/en/Wattz)与[石膏](https://www.museecamilleclaudel.fr/en/node/1372)两个版本的《华尔兹》。 |

弗里达·卡洛另补五家机构的记录。按年代可看[《弗里达与迭戈·里维拉》](https://www.sfmoma.org/artwork/36.6061/)、[《献给列夫·托洛茨基的自画像》](https://nmwa.org/art/collection/self-portrait-dedicated-leon-trotsky/)、[《戴荆棘项链与蜂鸟的自画像》](https://www.hrc.utexas.edu/frida-kahlo-self-portrait/)、[《与猴子和鹦鹉的自画像》](https://coleccion.malba.org.ar/Detail/objects/806)及[《流泪的椰子》](https://collections.lacma.org/object/93493)。中文题名为导览译名。

## 更新

在项目目录运行 `python3 -B tools/artist-sources-modern.py`。需要网络、Python 3 和 curl。脚本流式读取公开 CSV，逐页读取馆方 JSON，按同行者和作品链接去重。克洛岱尔和卡洛的补充记录由人工校对后列在脚本末尾。各馆会修订归属、更新链接或暂时限制访问，索引数量可能随之改变。索引仅覆盖所列馆方公开的部分记录，不等同于艺术家全集。

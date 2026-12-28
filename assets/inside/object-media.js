// A fallback for records outside the curated route. Look at what the record
// describes before using title words, which often only identify a subject.
function objectMedium(m){
 const medium=String(m.medium||'').trim(),title=String(m.title||'').trim();
 const creator=m.creator;
 // Untyped archive titles such as Van Gogh’s Vase with Roses are unreliable.
 if(!medium&&(creator||/^https?:/.test(m.url||'')))return creator==='duchamp'&&title==='Bicycle Wheel'?'design':'';
 if(!medium&&/still life|photograph|drawing|painting|study for|静物|油画|水彩|素描|版画|摄影/i.test(title))return '';
 // These are records of assembled objects, even when the documentation
 // mentions photographs, printed inserts or a canvas among their parts.
 if(/^(?:readymade documented|multiple of foam rubber)/i.test(medium))return 'design';
 if(creator==='kusama'&&/^presumably found baby stroller/i.test(medium))return 'volume';
 if(creator==='duchamp'&&/^(?:wood box|wood, glass and paint on canvas|(?:brown )?leather valise|sixty-eight miniature replicas|green linen-covered case|wooden box with stenciled|wall-hanging turntable)/i.test(medium))return 'design';
 if(/\bshadow ?box\b/i.test(medium)&&/^collage/i.test(medium))return 'design';
 if(/print|photo|gelatin silver|lithograph|graphite|\b(?:paper|canvas|ink|oil|pastel|gouache|tempera|watercolou?r|collotype|plate negative|woodcut|woodblock|etching|engraving|drypoint|aquatint|charcoal|pencil|drawing|painting|screen|silkscreen|book|journal|film|video|poster)\b|油画|素描|水彩|纸本|版画|摄影/i.test(medium))return '';
 if(/\b(?:ready[ -]?made|assemblage|altered iron|metal wheel mounted|found object)\b|现成品|装置艺术/i.test(medium))return 'design';
 // Keep a documented ready-made distinct from a vessel or a plaster cast.
 if(creator==='duchamp'&&/^(?:Fountain|Bicycle Wheel|Why Not Sneeze|3 (?:Standard )?Stoppages|Bottle Rack|Hat Rack|Fresh Widow|In Advance of the Broken Arm|Rotary Demisphere|Couple of Laundress|Pocket Chess Set)\b/i.test(title))return 'design';
 if(creator==='manray'&&/^(?:Gift|Cadeau|Letter Box|New York|Emak Bakia|L[’']Enigme|The Lovers|Ce qui manque|Obstruction|What We All Lack|Puériculture|Chess)\b/i.test(title))return 'design';
 if(creator==='kusama'&&/^(?:Suitcase|Violet Obsession|Accumulation No\. 1|The Passing Winter)$/i.test(title))return 'volume';
 if(/\b(?:furniture|chair|stool|table lamp|typewriter|sewing machine|flatiron|chess set|snow shovel|suitcase|birdcage|coat hangers|jewelry|laminate|plastic casing)\b|家具|熨斗|自行车轮/i.test(medium))return 'design';
 if(creator==='sottsass'&&/\b(?:chair|desk|watch|wristwatch|calculator|lamp|lighting system|telephone|typewriter|armchair|table|earrings|necklace|silvershade|room divider)\b/i.test(title))return 'design';
 if(/\b(?:sculpture|statuette|figurine|relief|bust|statue|medal)\b|雕塑|雕像|陶俑|石像|铜像|浮雕|造像|木雕|泥塑/i.test(medium+' '+title))return 'volume';
 if(/\b(?:porcelain|stoneware|earthenware|ceramics?|pottery|vessel|vases?|flask|teapot|bowl|teabowl|jar|ewer|saucer|cup|chalice|fruit dish)\b|瓷器|瓷罐|陶器|陶罐|花瓶|青花.*[瓶碗罐壶]|茶壶|酒壶|茶碗|陶瓷/i.test(medium+' '+title))return 'vessel';
 if(/\b(?:bronze|marble|plaster|terra[ -]?cotta|alabaster|stone|wonderstone|travertine|sandstone|limestone|concrete|clay|lead|carved wood|stuffed fabric|installation)\b|青铜|大理石|木雕|泥塑/i.test(medium))return 'volume';
 if(creator==='moore'&&/^(?:Elmwood|Pynkado wood|Beech)$/i.test(medium))return 'volume';
 if(/^(?:wood|stained glass|iron and nails|silver plate)$/i.test(medium)||/\b(?:chasuble|vestments|costume|trench coat|t-shirt|blouse|chess set|bicycle wheel|suit)\b|自行车轮|现成品|家具/i.test(title))return 'design';
 return '';
}

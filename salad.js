// Original 160 × 110 ingredient drawings. Each image is self-contained, including the salad box.
window.saladIngredients = function saladIngredients() {
  'use strict'
  const path = (colour, d) => '<path fill="#' + colour + '" d="' + d + '"/>'
  const oval = (colour, x, y, rx, ry) =>
    '<ellipse fill="#' + colour + '" cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '"/>'
  const group = (art, x, y, rotation = 0, scale = 1) =>
    '<g transform="translate(' + x + ' ' + y + ') rotate(' + rotation + ') scale(' + scale + ')">' + art + '</g>'
  const image = art => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 110" width="320" height="220">' + art + '</svg>'
  )

  // A breast sliced across the grain. The toasted sides show between the cuts.
  const fillet =
    path('b95e31', 'M-42 8Q-40-9-19-18Q-2-26 17-18Q34-13 41 0L42 11Q42 20 32 22Q0 28-31 21Q-43 19-42 8Z') +
    path('e48b42', 'M-41 5Q-40-10-17-20Q4-30 28-14Q44-3 42 11Q28 17 7 17Q-22 18-41 10Z') +
    path('ffdfb9', 'M-40 7C-39-6-20-17-1-17C18-17 34-8 40 6Q43 12 35 15Q6 21-34 14Q-41 13-40 7Z') +
    path('fff2d9', 'M-39 5C-29-18 17-25 36 1Q41 9 34 10Q6 15-33 10Q-39 10-39 5Z') +
    path('f0c8a2', 'M-29 6Q-24 0-13-3Q-21 2-24 7ZM-16 8Q-12 1 0-5Q-9 2-11 8ZM1 10Q6 1 17-2Q8 4 6 10ZM17 9L24 4L20 9Z') +
    path('a85229', 'M-26-14L-21-18L-15-14L-20-13ZM-15-21L-10-22L-5-17L-10-16ZM-3-24L2-24L8-16L3-17ZM11-21L17-19L22-11L16-14Z')
  const chicken =
    group(fillet, 110, 30, 2, .99) + group(fillet, 91, 45, 7, 1.08) +
    group(fillet, 69, 62, 11, 1.13) + group(fillet, 51, 77, 14, 1.04)

  // The calyx and translucent seed pockets distinguish a whole tomato from the cut side.
  const wholeTomato =
    path('cd3437', 'M-36-2C-36-23-18-32-2-29C20-33 36-20 36-1C36 18 20 33-1 33C-22 33-36 18-36-2Z') +
    path('fb5141', 'M-35-5C-32-26-17-31-2-29C13-33 31-25 32-9C34 8 20 24 1 24C-20 24-36 13-35-5Z') +
    path('ff7860', 'M-31-8Q-26-27-6-23L13-20Q6-5-10 2Q-31 11-31-8Z') +
    oval('ffe6ba', -21, -10, 5, 3.5) +
    path('2b884d', 'M-7-26Q-14-32-24-31L-13-24L-25-18Q-12-17-4-21L2-13L6-21Q12-18 26-20L12-26L20-31L3-29L0-37L-5-35Z') +
    path('81b642', 'M-5-27L-4-36L0-37L3-26L-8-20L-16-19Z')
  const wedge =
    path('cd3032', 'M-50-12Q-49 24-20 32Q18 45 43 18Q51 8 52-9Z') +
    path('fa4c38', 'M-50-10Q-45 21-12 26Q19 31 43 11L51-9Q20-44-16-33Q-38-29-50-10Z') +
    path('ff9781', 'M-49-10Q-39-33-5-34Q34-37 50-10Q34 16 2 17Q-35 17-49-10Z') +
    path('ea463b', 'M-40-11C-33-25-14-32-7-24Q-2-17-7 3Q-30 7-40-11ZM7-24C15-33 34-24 41-10Q33 7 8 3Q3-17 7-24Z') +
    path('ffba89', 'M-32-9Q-27-19-15-16L-7-14L-1-19L7-14L13-16Q26-20 32-9L11-6L1 10L-10-6Z') +
    oval('ffdd92', -21, -20, 3, 2) + oval('ffdd92', -27, -6, 3, 2) + oval('ffdd92', -15, -3, 2, 3) +
    oval('ffdd92', 19, -20, 3, 2) + oval('ffdd92', 27, -6, 3, 2) + oval('ffdd92', 15, -3, 2, 3)
  const tomato = group(wholeTomato, 50, 49, -13, 1.17) + group(wedge, 100, 65, -12, 1.04)

  const leaf = (tone, light, rib) =>
    path(tone, 'M1 50Q-8 34-26 25Q-47 20-36 5Q-51-7-33-21Q-38-37-19-35Q-8-50 5-38Q21-49 28-31Q46-27 37-10Q54 4 34 14Q36 24 23 28Q11 32 1 50Z') +
    path(light, 'M-31 15Q-42 12-32 2Q-46-10-28-19Q-33-35-15-29Q-10-43 5-32Q19-44 24-25Q42-24 30-8Q44 2 28 10Q25-7 13-1Q12-14 0-12Q-15-18-18-1Q-30 0-31 15Z') +
    path(rib, 'M-3 46L-2 22L-22 4L-3 15Q-4 3-5-2L-18-16L-4-8L1-24L1 4L21-12L2 10L3 24L21 12L4 31L4 46Z')
  const emerald = leaf('268651', '45b658', 'b5e174')
  const lime = leaf('65b439', 'aade49', 'e7f78a')
  const lettuce =
    group(emerald, 50, 54, -43, .99) + group(emerald, 111, 52, 47, .98) +
    group(lime, 80, 51, 5, 1.08) + group(emerald, 95, 69, 43, .68) + group(lime, 65, 73, -55, .68)

  const seedArm =
    path('c4e582', 'M-2 1C-7-3-11-11-5-17Q0-20 5-17C11-11 7-3 2 1Z') +
    oval('fff9cf', -3, -12, 1.8, 3.5) + oval('fff9cf', 3, -9, 1.7, 3.8)
  const cukeSlice =
    oval('196b47', 0, 6, 34, 27) +
    path('298a4e', 'M-34 0H34V7Q31 27 7 31H-7Q-33 24-34 8Z') +
    path('196b47', 'M-29 11L-23 17L-22 25L-28 21ZM-11 22L-5 22L-4 33L-10 32ZM12 18L17 18L19 28L13 31Z') +
    oval('42aa54', 0, 0, 34, 26) + oval('bce262', 0, 0, 30, 23) + oval('e4f7ac', 0, 0, 26, 20) +
    '<g transform="scale(1.15 1)">' + [0, 120, 240].map(a => group(seedArm, 0, 0, a)).join('') + '</g>'
  const cucumber =
    group(cukeSlice, 50, 36, -14, 1.13) + group(cukeSlice, 110, 42, 19, 1.16) +
    group(cukeSlice, 74, 64, -5, 1.19)

  const egg =
    path('dbb99c', 'M-50-6Q-38-33-5-31Q38-30 48-8Q56 5 43 20Q29 36-5 36Q-40 36-50 10Z') +
    path('f2ddbc', 'M-50-6Q-42-33-5-31Q39-30 48-9Q56 7 36 22Q17 33-9 32Q-40 30-50 11Z') +
    path('fffdf0', 'M-51 0C-51-18-30-31-6-31C16-31 48-16 48-1C48 16 20 25-5 25C-33 25-51 15-51 0Z') +
    oval('eb8d29', -8, -2, 24, 20) + oval('ffbe14', -9, -4, 23, 18) +
    path('ffdf4e', 'M-27-4Q-26-18-10-18Q0-18 4-13Q-14-14-21-4Z')
  const eggHalf = group(egg, 96, 37, 11, 1.02) + group(egg, 67, 63, -12, 1.14)

  const kernel =
    path('ee931b', 'M-13-8Q-11-16 9-13Q17-10 13 2L9 13Q5 16-6 15Q-12 13-13-8Z') +
    path('ffc627', 'M-13-8Q-11-16 9-13Q16-10 11 2Q8 10 6 11L-6 11Q-11 8-13-8Z') +
    path('ffe755', 'M-12-7Q-11-14 7-11Q13-9 10-3Q7 1-7 0Q-12 0-12-7Z') +
    oval('fff4b1', -5, -7, 4, 2)
  const corn = [
    [54, 27, -21], [81, 23, 12], [108, 31, 27], [34, 47, -36], [64, 49, 18], [94, 48, -13], [124, 53, 26],
    [48, 66, -12], [79, 66, 17], [106, 69, -21], [22, 76, -37], [60, 85, 16], [91, 87, -6], [132, 81, 42]
  ].map(([x,y,a]) => group(kernel,x,y,a,1.12)).join('')

  const avocado =
    group(
      path('245f41', 'M-66 5C-65-25-40-44-12-41C6-40 19-26 46-24C75-22 75 10 56 22Q45 28 33 29C9 33-7 49-32 44C-53 39-67 25-66 5Z') +
      path('629c3c', 'M-66 0C-65-25-40-44-12-41C6-40 16-29 46-24C66-21 72-6 62 7C52 22 31 17 6 29Q-39 52-61 20Q-66 12-66 0Z') +
      path('b6d93d', 'M-62-2C-59-29-32-45-5-35C12-28 26-23 46-21C64-19 69 1 53 9Q44 14 30 15C7 18-18 43-43 29Q-63 19-62-2Z') +
      path('edee83', 'M-55-3C-51-26-29-37-6-30Q14-19 40-17C60-16 61 3 44 8Q27 9 9 16C-20 32-58 30-55-3Z') +
      oval('daaa53', -19, -1, 27, 24) + oval('8f4529', -21, -5, 25, 24) +
      oval('b76135', -23, -9, 22, 19) +
      path('e49c59', 'M-40-11Q-36-25-20-24Q-12-22-17-20Q-29-21-34-11Q-40-5-40-11Z'),
      79, 48, -13, 1.09
    )

  const radishSlice = oval('ce3757',0,4,32,23) + oval('ff617b',0,0,32,23) +
    oval('ffd1cf',0,0,29,21) + oval('fff8e9',0,0,25,19) +
    path('f8e7d7','M-17-7L-2-3L11-13L5-1L20 5L2 3L-8 13L-4 2Z')
  const radish =
    path('479d4a','M55 42Q36 17 32 19Q22 4 43 9Q54 7 58 29Q59-3 77 7Q80 16 66 28Q80 15 90 19Q100 29 81 33L62 41Z') +
    path('b4345b','M55 28Q99 26 100 58Q99 82 72 91L76 104L65 94Q45 96 28 87Q6 73 13 52Q19 30 55 28Z') +
    oval('f44669',53,58,41,29) + oval('ff758b',44,50,26,16) +
    oval('ffdad0',31,48,6,3.5) + path('95c443','M55 34L38 15L58 29L69 14L63 31L78 27L61 37Z') +
    group(radishSlice,112,58,15,1.2) + group(radishSlice,95,78,-10,1.04)

  // Clear takeaway box: the far edge is behind the garnish, the front face tints the lower leaves.
  const salad =
    path('8eb6bd','M5 53L21 32Q24 29 35 29H125Q135 29 138 33L155 53L141 95Q140 104 128 104H33Q21 104 19 95Z') +
    path('ecffff','M8 52L25 32H134L152 53L138 94Q136 101 129 101H30Q23 101 21 94Z') +
    path('559742','M10 52Q13 30 52 31H121Q144 33 149 50L135 93H25Z') +
    group(emerald,33,42,-54,.59) + group(lime,51,35,-12,.62) +
    group(emerald,83,32,21,.59) + group(lime,120,38,33,.64) +
    group(cukeSlice,30,40,-31,.57) + group(egg,95,29,-30,.57) +
    group(wholeTomato,132,40,19,.52) + group(fillet,57,40,16,.49) +
    group(fillet,51,49,20,.51) + group(wedge,96,53,-11,.44) +
    group(emerald,112,66,35,.48) + group(lime,37,66,-25,.48) +
    group(lime,74,71,18,.48) + group(cukeSlice,119,71,-28,.47) +
    group(wholeTomato,52,73,-17,.41) +
    [[74,42],[70,53],[81,50],[94,74],[85,81],[99,83],[32,79]].map(([x,y],i) => group(kernel,x,y,i*19,.38)).join('') +
    '<path fill="#d1f5f6" opacity=".4" d="M10 57H150L139 94Q137 101 127 101H31Q23 101 20 94Z"/>' +
    path('9bced5','M9 57H151L148 63H12Z') +
    path('edffff','M8 53H152Q158 53 158 56Q158 60 153 60H7Q2 60 2 56Q2 53 8 53Z') +
    path('e7ffff','M18 63L25 64L33 96L27 94ZM139 64H145L136 94L131 96Z') +
    path('c6ebec','M26 93Q45 98 133 93L131 99H29Z') +
    '<path fill="white" opacity=".59" d="M35 65H47L41 86ZM111 64H123L114 90Z"/>'

  return {
    chicken: image(chicken), tomato: image(tomato), lettuce: image(lettuce),
    cucumber: image(cucumber), eggHalf: image(eggHalf), corn: image(corn),
    avocado: image(avocado), radish: image(radish), salad: image(salad)
  }
}

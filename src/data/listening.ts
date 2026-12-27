export type ListeningTrack = {
  title: string;
  artist: string;
  mood: string;
  note: string;
  /** 站内音频路径；音频文件放在 public/music/ 下。 */
  src: string;
};

/**
 * 「听觉手记」歌单。
 * 想换歌、改手记或替换音频，直接编辑下面的列表与 public/music/ 里的文件即可。
 * 试听链接会按「歌手 + 歌名」跳转到对应平台的搜索页。
 */
export const listeningTracks: ListeningTrack[] = [
  {
    title: '静下来',
    artist: '赵雷',
    mood: '安静',
    src: '/music/jing-xia-lai.mp3',
    note: '把它放在第一首，多少有一点私心：写东西之前，我最需要的就是静下来。有些歌不必多热闹，它只要在那里，就像有人轻轻把门带上。',
  },
  {
    title: '少年锦时',
    artist: '赵雷',
    mood: '回望',
    src: '/music/shao-nian-jin-shi.mp3',
    note: '适合关于成长和旧时光的段落。听着它，会想起一些并没有发生什么大事、却又舍不得忘记的下午。',
  },
  {
    title: '安和桥',
    artist: '宋冬野',
    mood: '旧时光',
    src: '/music/an-he-qiao.mp3',
    note: '有些地方不在任何行程里，却会在某一天忽然想起。写时间、告别和旧城时，它像傍晚的影子，慢慢拉长。',
  },
  {
    title: '理想三旬',
    artist: '陈鸿宇',
    mood: '迟疑',
    src: '/music/li-xiang-san-xun.mp3',
    note: '三十岁未必只是一个年龄，也可以是一种回头看的心情。它适合放在那些关于选择、迟疑，以及仍然想出发的文字旁边。',
  },
  {
    title: '奇妙能力歌',
    artist: '陈粒',
    mood: '感受',
    src: '/music/qi-miao-neng-li-ge.mp3',
    note: '写作很多时候是在把模糊的感受说清楚，而这首歌提醒我：感受本身也可以不讲道理。适合配一首诗，或者一段没有结论的话。',
  },
  {
    title: '好久不见',
    artist: '陈奕迅',
    mood: '错过',
    src: '/music/hao-jiu-bu-jian.mp3',
    note: '有些人不是不想见，只是不知道见了该说什么。它适合放在回忆类随笔的末尾，让那些没有说出口的话，留在旋律里。',
  },
];

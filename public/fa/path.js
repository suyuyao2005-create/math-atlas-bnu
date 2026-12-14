// The same questions frame the chapter overview, the opening of each lesson and its conclusion.
const chapterStories = [
  {
    question: "一列近似函数，怎样给出一个真正的解？",
    background: "求一个数的极限时，我们知道怎样量误差。把未知数换成整条函数曲线，一处偏差和整体偏差就可能给出两种结论。第一章先选定距离，再问近似过程何时能在选定的空间里结束。",
    groups: [
      ["从迭代出发，发现空间可能缺了极限", "先试着解 x=Tx。几何级数能估计后面所有步的总误差，但“各项互相靠近”和“它们靠近空间里的某一点”之间，还隔着完备性。"],
      ["没有尾项估计，还能从近似里找到解吗？", "如果只能证明近似解有界，就得考虑抽子列。有限维中熟悉的闭有界集在无限维会失去紧性。引入范数后，正好可以看清这条分界线。"],
      ["给空间加上几何结构，换两种求解办法", "凸性允许把几个候选解加权平均，配合紧性可以构造不动点。内积还能辨认方向，于是“离目标最近”变成可计算的正交条件。"]
    ],
    conclusion: "压缩迭代用完备性接住整列，紧性方法先抽出收敛子列，正交投影则靠内积刻画最近点。三条路用到的假设不同，做题时首先看手里究竟有哪种估计。",
    test: "若 ‖Txₙ−xₙ‖→0，空间完备、T 连续，是否已有不动点？",
    solution: "还缺一个能收敛的候选序列。取完备空间 [1,∞)，T(x)=x+1/x，令 xₙ=n。误差 1/n 趋零，却没有不动点。若能再抽到 xₙₖ→x，连续性才给出 Tx=x。",
    next: "第一章给出把近似解送到极限的条件。可是把极限代回方程时，凭什么把 T 移进极限号？",
    nextTitle:"第二章 · 线性算子与线性泛函", nextLink:"#chapter/2"
  },
  {
    question: "空间选定以后，方程什么时候有解，解又有多稳定？",
    background: "把方程写作 Au=g。正向看，u 的小误差会让 Au 偏离多少？反向看，g 的微小变化会不会让解剧烈变化？还要能识别哪些 g 根本不在 A 的值域里。第二章围绕这三个问题展开。",
    groups: [
      ["从函数的极限，到算子的连续性", "积分、取值、投影都以函数为输入。先用算子范数衡量它们放大误差的程度，再借 Hilbert 空间的几何，解释一个标量测量到底测了哪个方向。"],
      ["解的误差怎样估计，方程无解又怎样证明？", "从完备性出发，Baire 定理把局部信息变成统一估计。沿另一条路，Hahn–Banach 让我们从子空间构造测试泛函，检验一个方程可能满足的条件。"],
      ["把有限维的坐标与特征值推广到无限维", "连续泛函给出观察向量的许多方式，于是有了弱收敛。再把参数放回方程，逐个检查 λI−T 能否稳定求逆，就得到谱。"]
    ],
    conclusion: "有界性控制正向误差，有界逆控制反向误差。对偶能检测目标是否落在值域的闭包中，谱则记录哪些参数使有界可逆性失效。值域若不闭，能任意逼近目标和能精确命中目标仍有距离。",
    test: "若所有在 A 的值域上为零的连续泛函也都在 g 处为零，能断言 Au=g 有解吗？",
    solution: "一般只能推出 g 属于值域的闭包。取 ℓ² 上的 A(x)=(xₙ/n)。值域含所有有限支撑序列，因而稠密，但 g=(1/n) 的原像只能是常数列 (1,1,…)，它不在 ℓ² 中。值域若闭，Hahn–Banach 的分离结论才让这个判据充足。",
    next: "回到积分方程。让参数穿过 1，看看“没有解”和“解不唯一”怎样在同一个算子上发生。",
    nextTitle:"回到积分方程", nextLink:"#path/compatibility"
  }
];

const lessonStories = [
  {
    task:"把解方程变成能控制误差的迭代",
    before:"面对函数方程 u=Tu，可以先猜一条曲线 u₀，再反复把它代回右边。只要相邻曲线越来越近，就可以停下来吗？调和级数的部分和相邻差趋零，自己却跑向无穷。我们需要一次控制未来所有步的总误差。",
    result:"统一的压缩系数让所有剩余步长被同一个几何级数控制，给出 Cauchy 列。完备性提供极限，连续性让极限满足方程，压缩性再排除第二个解。",
    bridge:"假如所有误差估计都成立，极限偏偏落在空间外，该怎么把它补回来？",
    related:[["看积分方程里的压缩系数","#path/iterate"]]
  },
  {
    task:"给 Cauchy 列补上缺失的极限",
    before:"在有理数中不断逼近 √2，误差可以任意小，空间里却没有那个答案。函数空间里也会发生同一件事。要补上极限，还要保证两种逼近同一目标的算法只创造一个新点。",
    result:"用等价类记录同一目标，用距离的极限定义新距离。等距性保留旧问题的误差，稠密性让每个新点都能由原空间近似。",
    bridge:"完备化解决了 Cauchy 列的去向。如果已知的仅仅是一列候选解有界，怎样从里面挑出一条 Cauchy 子列？",
    related:[["回看压缩估计","#lesson/1/thm"]]
  },
  {
    task:"找出保证子列收敛的条件",
    before:"做极小化时，我们常能找到一列函数，使误差逐渐逼近下确界，却很难估计两项之间的距离。此时可以换个目标，只选出一条收敛子列。有限个小球能否盖住所有候选点，就成了决定性的问题。",
    result:"在每个尺度用有限个小球筛选，就能选到 Cauchy 子列。再由完备性得到极限。ℓ² 的标准单位向量说明，一个大球装得下的点，未必能被有限个小球盖住。",
    bridge:"有限维空间中为何一个有界性条件就够了？把距离同向量的加法与缩放联系起来，才能说明到底是哪一步需要有限维。",
    related:[["无限维单位球的反例","#lesson/4/riesz-lemma"]]
  },
  {
    task:"用范数比较误差，识别维数的作用",
    before:"同一批连续函数，可以量最大偏差，也可以量平均偏差。对 uₙ(t)=tⁿ，前者恒为 1，后者是 1/(n+1)。换一把尺，连收敛都变了。我们希望知道，哪些空间允许自由换尺？",
    result:"有限维中范数彼此等价，闭有界集紧，所以有限维子空间的最佳逼近元存在。无限维中，Riesz 引理构造出相互分离的单位向量，指出紧性失效的原因。",
    bridge:"回到第一节。没有压缩估计，如果能把复杂的函数先近似成有限维问题，还能证明不动点存在吗？",
    related:[["从列紧性抽子列","#lesson/3/thm"],["比较两种误差","#path"]]
  },
  {
    task:"不用压缩条件也能证明解的存在",
    before:"连续映射可能让迭代一直来回跳。若像相对紧，就能用有限个点去近似它。为了把这些点连续地拼在一起，又让新点留在允许的区域内，我们需要凸组合。",
    result:"把无限维的像近似到有限个点的凸包中，用 Brouwer 得到近似不动点，再靠相对紧性和连续性取极限。这条路线给出存在性，唯一性需要额外条件。",
    bridge:"凸性还藏着另一个问题。给定集合外的目标，如何在允许的集合中选出离它最近的点？内积能把误差拆成两个正交部分。",
    related:[["比较压缩映象原理","#lesson/1/thm"],["看有限维近似怎样构造","#lesson/5/schauder"]]
  },
  {
    task:"把最小化问题变成正交条件",
    before:"第一章第 4 节用有限维紧性证明最佳逼近元存在。在 Hilbert 空间的无限维闭子空间里，闭单位球一般不紧。此时取两个近似最优点的中点，平行四边形恒等式会迫使这两个点互相靠近。",
    result:"极小化序列成了 Cauchy 列，闭性和完备性给出极限。沿子空间中任意方向做微扰，得到残差正交。这样既证明唯一性，也给出求投影的方法。",
    bridge:"固定一个方向 y，把 x 变成数 ⟨x,y⟩。这类运算能否和极限交换？所有连续线性测量都能这样写吗？",
    related:[["看平均值怎样成为投影","#path/project"],["从正交投影到 Riesz 表示","#lesson/8/thm"]]
  },
  {
    task:"把交换极限的问题化成一个不等式",
    before:"设 uₙ 是近似解，Auₙ→g，且 uₙ→u。要得出 Au=g，还缺 Auₙ→Au。对线性算子，两点间的误差可以搬到原点，再靠齐次性统一缩到单位球上。",
    result:"‖Auₙ−Au‖≤‖A‖‖uₙ−u‖ 把正向稳定性写成一个常数。若值域是标量域，这样的算子便是连续线性泛函，积分就是其中一例。",
    bridge:"一个看似抽象的泛函，在 Hilbert 空间里是否只测量向量的某个方向？",
    related:[["从极限与积分交换说起","#path"],["回看内积与投影","#lesson/6/thm"]]
  },
  {
    task:"用一个向量代表一次线性测量",
    before:"连续泛函 f 在核上恒为零。把任意向量分成沿核与垂直于核的两部分，只有后一部分影响读数。第一章建立的正交分解，在这里给出了构造表示向量的办法。",
    result:"Hilbert 空间中的连续线性泛函可以由唯一向量表示，泛函范数恰好是该向量的长度。于是研究 f 的大小可以直接使用内积几何。",
    bridge:"表示定理一次处理一个泛函。若有一整族测量，只知道对每个输入它们各自有界，能找到共同的误差上界吗？",
    related:[["表示定理用到的投影","#lesson/6/thm"],["没有内积时怎样构造泛函","#lesson/10/thm"]]
  },
  {
    task:"从逐点信息得到全局的稳定性估计",
    before:"已知每个 g 都能唯一解出 u，能否断言小扰动只会引起小变化？另一个问题是，若一族算子对每个固定输入都有界，界能否统一？两个问题都能写成可数个闭集覆盖整个空间。",
    result:"Baire 定理让其中一层包含小球。对算子族，把小球移回原点得到共鸣定理。对满射，再用级数消去逼近误差得到开映象定理，继而推出有界逆与闭图象定理。",
    bridge:"若满射性恰恰是未知的，我们怎样证明某个 g 无法命中？试着找一个在整个值域上都为零、在 g 处却非零的泛函。",
    related:[["比较正向和反向估计","#path/spectrum"],["回看完备性","#lesson/2/thm"]]
  },
  {
    task:"用一个泛函证明目标不可能被逼近",
    before:"设 M 是算子的值域，目标 g 与 M 相距 d>0。在 Hilbert 空间里，把 g 投影到 M 的闭包上，投影残差就给出了分离方向。一般赋范空间缺少正交，仍可以先规定测量规则，在 M 上读 0，在 g 上读 d，再把规则延拓到全空间。",
    result:"保范延拓给出与距离相匹配的连续泛函。用次线性泛函控制延拓，又能把子空间的线性几何推广到凸集分离。这样，一个标量不等式就能排除许多候选解。",
    bridge:"一个泛函能分开两个对象。若所有连续线性泛函都报告收敛，向量本身究竟以什么方式收敛？",
    related:[["看平均值怎样排除方程的解","#path/compatibility"],["距离公式的构造","#lesson/10/distance-duality"],["凸集分离","#lesson/10/separation"]]
  },
  {
    task:"用所有固定的测量重新定义收敛",
    before:"在 ℓ² 中，eₙ 始终长为 1，却向每个固定坐标交出趋零的读数。Hahn–Banach 保证所有单位泛函读数的上确界能恢复范数。让 n 趋于无穷时，能否先取极限，再取这个上确界？",
    result:"逐个测试得到弱收敛，统一控制全部单位泛函才得到范数收敛。在自反 Banach 空间里，有界列能抽出弱收敛子列。第一章失去的子列工具，在较弱的收敛意义下重新出现。",
    bridge:"再看算子方程。即便没有非零齐次解，值域仍可能只在空间里稠密。怎样把这些求逆失败的情形一起记录下来？",
    related:[["回看列紧性的障碍","#lesson/3/thm"],["用对偶检验值域闭包","#chapter/2/review"]]
  },
  {
    task:"找出方程在哪些参数上无法稳定求逆",
    before:"有限维中，方阵的核为零就能保证满射。无限维里，右移算子已经破坏了这条等价关系。于是研究 λI−T 时，需要同时问单射、满射与逆的连续性。",
    result:"谱收集 λI−T 没有有界双侧逆的参数。大参数区间可以用 Neumann 级数构造逆，谱半径公式再用 T 的高次幂描述整个谱的最外边界。",
    bridge:"回到开头的方程 u−λPu=g。P 的谱是 {0,1}，但这个方程只在 λ=1 时失去可逆性。两个参数怎样换算？",
    related:[["回到方程，核对参数","#path/spectrum"],["回看有界逆定理","#lesson/9/open-mapping"]]
  }
];

function lessonOpening(i) {
  const story = lessonStories[i];
  return '<section class="lesson-origin"><a href="#chapter/' + (ch(i)+1) + '/group' + Math.floor((i%6)/2) +
    '">回看本章脉络</a><h2>' + story.task + '</h2><p>' + story.before + '</p></section>';
}

function exchangeExample() {
  return `<section class="exchange-example">
    <h2>又回到了交换极限的问题</h2>
    <p>在 ℓ² 中，取标准单位向量 eₙ。对每个固定的单位向量 y，内积的绝对值 |⟨eₙ,y⟩| 就是 |yₙ|，它随 n 趋于零。把极限与上确界换一下次序，会得到两个不同的数。</p>
    <div class="exchange-pair">
      <div><b>先固定方向，再取极限</b>
        <div class="course-eq">sup<sub>‖y‖≤1</sub> lim<sub>n→∞</sub> |⟨eₙ,y⟩| = 0</div>
        <p>每个固定的 y 都给出 0，取上确界还是 0。这是弱收敛。</p>
      </div>
      <div><b>先选最大的读数，再取极限</b>
        <div class="course-eq">lim<sub>n→∞</sub> sup<sub>‖y‖≤1</sub> |⟨eₙ,y⟩| = 1</div>
        <p>每次都能重新选 y=eₙ，达到上界 1。这就是 ‖eₙ‖₂，因而没有范数收敛到零。</p>
      </div>
    </div>
    <p>从第一章到这里，同一个例子出现了两次。先前，单位向量两两相距 √2，说明有界列未必有范数收敛子列。现在，整列向量都弱收敛到零。改变收敛的定义，能重新获得抽取极限的机会。</p>
    <div class="story-links"><a href="#lesson/3/thm">回看第一章的列紧性</a><a href="#lesson/11/thm">看弱收敛的证明</a></div>
  </section>`;
}
function lessonEnding(i) {
  const story = lessonStories[i];
  const destination = i < 11 ? sectionLink(i+1) : "#path/spectrum";
  const label = i < 11 ? tag(i+1) + " · " + lessons[i+1].title : "检验积分方程的可逆性";
  return '<section class="lesson-return"><h2>回到本节的问题</h2><p>' + story.result +
    '</p><div class="story-links">' + story.related.map(([name,href])=>'<a href="'+href+'">'+name+'</a>').join("") +
    '</div><div class="next-question"><p>' + story.bridge + '</p><a class="link" href="' + destination + '">' + label + '</a></div></section>';
}
function chapter(c) {
  const story = chapterStories[c], book = chapters[c];
  const groups = story.groups.map(([title,background], n) => {
    const first = c*6+n*2;
    const links = [first,first+1].map(i =>
      '<a class="study-step" href="'+sectionLink(i)+'"><span>§'+sec(i)+'　'+lessons[i].title+
      (state.done.includes(i) ? '　✓ 已学' : '')+'</span><b>'+lessonStories[i].task+'</b></a>').join("");
    return '<section class="chapter-group" id="group'+n+'"><h2>'+title+'</h2><p>'+background+
      '</p><div class="step-links">'+links+'</div></section>';
  }).join("");
  return crumb(book.label) + '<div class="chapter-story"><header class="story-hero"><div class="kicker">' +
    book.label+' · '+book.title+'</div><h1>'+story.question+'</h1><p>'+story.background+
    '</p><a class="link" href="#path/'+(c?'compatibility':'iterate')+'">用积分方程读这一章</a></header>' +
    '<div class="chapter-rail">'+groups+'</div><section class="chapter-review" id="review"><h2>章末回看</h2><p>'+
    story.conclusion+'</p><details class="proofcard"><summary>'+story.test+'</summary><p>'+story.solution+
    '</p></details><div class="next-question"><p>'+story.next+'</p><a class="btn primary" href="'+story.nextLink+'">'+
    story.nextTitle+'</a></div></section></div>';
}

const investigations = [
  {
    key:"iterate", label:"迭代找解", title:"把右边反复代回去，能逼近真解吗？",
    text:"从 u₀=0 开始，把 uₙ 代回右边得到 uₙ₊₁=g+λPuₙ。取平均不会放大最大误差，所以当 |λ|<1 时，右端把两条曲线的距离控制在原来的 |λ| 倍以内。C[0,1] 配最大范数是完备的，压缩映象原理就给出唯一解。",
    formula:"‖uₙ₊₁−uₙ‖∞ ≤ |λ| ‖uₙ−uₙ₋₁‖∞",
    calculation:"记 mₙ=∫₀¹uₙ(t)dt，c=∫₀¹g(t)dt。两边取平均得到 mₙ₊₁=c+λmₙ。由 m₀=0，逐次代入得 mₙ=c(1+λ+⋯+λⁿ⁻¹)。当 c=1、λ=1.5 时，这个数列发散。可是我们只检验了一种算法，还需要直接检查方程。",
    links:[[0,"thm","压缩映象"],[1,"thm","完备化"],[4,"schauder","比较紧性方法"]],
    segue:"算法发散时，能否把方程拆成两个更简单的问题？"
  },
  {
    key:"project",label:"正交分解",title:"一条曲线里，究竟哪部分被方程改变了？",
    text:"在 L²[0,1] 中用内积看这道题。常函数 1 的长度恰好为 1，因此 Pu=⟨u,1⟩·1 是到常函数子空间的正交投影。把 u 写成平均值 m 与零均值部分 v 的和。右端加上的 λPu 是常数，根本改不了曲线的起伏。",
    formula:"u=m+v，　v(t)=sin(2πt)，　(1−λ)m=c",
    calculation:"对原方程施加 P，利用 P²=P 得 (1−λ)Pu=Pg。再施加 I−P，因 (I−P)P=0，得到 (I−P)u=(I−P)g。两部分合起来，λ≠1 时 u(t)=sin(2πt)+c/(1−λ)。取 λ=1.5、c=1 得 m=−2，刚才发散的迭代对应一个完全确定的解。",
    links:[[5,"thm","正交投影"],[7,"thm","Riesz 表示"],[6,"thm","算子范数"]],
    segue:"当 λ=1，平均值方程只剩 0·m=c。谁能辨认哪些右端允许有解？"
  },
  {
    key:"compatibility",label:"检验可解性",title:"能否只算一次积分，就断定方程无解？",
    text:"取 λ=1。对任何 u，u−Pu 都有零平均值，故右端 g 也必须有零平均值。反过来，若 Pg=0，直接取 u=g 就能解出方程。再加上任意常数也成立。一个标量条件同时解释了无解和无穷多解。",
    formula:"Ran(I−P) = ker ℓ，　ℓ(g) = ∫₀¹g(t)dt",
    calculation:"本例中的检验泛函 ℓ 已经写得出来。对一般算子 A，若 g 不在值域的闭包中，Hahn–Banach 保证存在 f 在值域上为零，却满足 f(g)≠0。用共轭算子写就是 A*f=0。这给出排除解的证据。若值域不闭，所有这类测试都通过也只能保证 g 在值域闭包里。",
    links:[[9,"distance-duality","到子空间的距离"],[9,"separation","凸集分离"],[10,"concept0","共轭算子"]],
    segue:"λ 只差一点点就等于 1 时，虽然解唯一，右端的一点误差会被放大多少？"
  },
  {
    key:"spectrum",label:"稳定性与谱",title:"可解以后，为什么还要研究算子的谱？",
    text:"把右端的平均值改变 Δc，解的平均值就改变 Δc/(1−λ)。在 L² 中，常函数和零均值函数互相正交，逆算子在两个方向上的放大倍数分别为 1/|1−λ| 与 1。λ 每靠近 1 一步，最坏情形下的误差都可能更大。",
    formula:"λ ≠ 1 时，　‖(I−λP)⁻¹‖₂→₂ = max{1, 1/|1−λ|}",
    calculation:"P 在常函数上等于 I，在零均值子空间上等于 0，所以 μI−P 在这两部分上分别乘 μ−1 和 μ，谱 σ(P)={0,1}。对 λ≠0，把 I−λP 写成 λ(λ⁻¹I−P)，可见原方程失去可逆性的条件是 1/λ∈σ(P)。λ=0 时原算子就是 I。这样，参数 λ 与谱参数 μ 的关系也清楚了。",
    links:[[8,"open-mapping","有界逆定理"],[11,"thm","Neumann 级数"],[11,"spectrum","谱与预解集"]],
    segue:"现在再看 λ=1.5 的情形。迭代发散与逆算子存在，为什么能同时成立？"
  }
];
function pathPage(key) {
  const n = Math.max(0,investigations.findIndex(s=>s.key===key));
  const current = investigations[n];
  const tabs = investigations.map((s,i) => '<a href="#path/'+s.key+'" '+(i===n?'aria-current="step"':'')+'>'+s.label+'</a>').join("");
  const seeAlso = current.links.map(([i,anchor,label]) =>
    '<a href="'+sectionLink(i)+'/'+anchor+'">'+tag(i)+'　'+label+'</a>').join("");
  const next = investigations[n+1];
  return `<div class="path-page">
    ${crumb("问题主线")}
    <div class="path-intro">
      <div><div class="kicker">从数学分析到泛函分析</div>
        <h1 class="pagetitle">极限能不能移进积分号？</h1>
        <p>在实变函数里，可以用控制收敛定理回答这个问题。换个角度，把每个可积函数当成一个点，把积分看成映射 ℓ(u)=∫₀¹u(t)dt。现在要问的是，给函数空间选什么距离，才能让 ℓ 连续？</p>
        <p>把这个问题推到求解方程上，第一章要选好空间，让近似函数有机会收敛。第二章要研究空间之间的映射，让我们能把极限代回方程，并判断解是否稳定。</p>
      </div>
      <aside class="limit-note"><h2>同一列函数，两种误差</h2>
        <div class="course-eq">uₙ(t) = tⁿ，　0 ≤ t ≤ 1</div>
        <p>积分误差 ‖uₙ‖₁ = 1/(n+1) 趋于零，最大误差 ‖uₙ‖∞ = 1。</p>
        <p>在 C[0,1] 上，|ℓ(u)−ℓ(v)|≤‖u−v‖₁，因而积分会跟着收敛。取端点值却不行，uₙ(1) 始终等于 1，极限函数 0 在端点的值是 0。</p>
      </aside>
    </div>
    <section class="casebook" id="equation">
      <div class="case-opening">
        <div class="kicker">贯穿两章的例题</div>
        <h2>一条积分方程，四个问题</h2>
        <p>给定 g(t)=sin(2πt)+c。要找一条曲线 u，使它比 g 多出的常数，恰好等于 u 自身平均值的 λ 倍。</p>
        <div class="course-eq">u(t) − λ Pu = g(t)，　Pu = ∫₀¹u(s) ds</div>
        <p class="notation">这里把平均值看成一条常函数。先在连续函数中求解，讨论正交和谱时把同一个 P 放在 L²[0,1] 上。</p>
      </div>
      <div class="case-tabs" aria-label="例题的四个问题">${tabs}</div>
      <div class="case-stage">
        <article><h3>${current.title}</h3><p>${current.text}</p>
          <div class="course-eq">${mathText(current.formula)}</div>
          <details class="proofcard"><summary>展开关键计算</summary><p>${mathText(current.calculation)}</p></details>
          <div class="story-links">${seeAlso}</div>
        </article>
        <section class="equation-lab" aria-label="积分方程实验">
          <div class="labhead"><b>${["逐次逼近","曲线与平均值","右端的相容条件","逆算子的放大倍数"][n]}</b>
            <select id="rhs" aria-label="右端平均值"><option value="1">c = 1</option><option value="0">c = 0</option></select>
          </div>
          <canvas id="curve" role="img" aria-label="积分方程的曲线图"></canvas>
          <div class="curve-key" id="curve-key"></div>
          <div class="case-param"><label for="lambda">λ = <output id="lambda-value"></output></label>
            <input id="lambda" type="range" min="0" max="2" step="0.05" value="${[.5,1.5,1,.9][n]}"></div>
          <div class="case-param" id="iteration-row" ${n===0?"":"hidden"}><label for="iterations">n = <output id="iteration-value"></output></label>
            <input id="iterations" type="range" min="1" max="10" value="4"></div>
          <div class="case-param" id="mean-row" hidden><label for="free-mean">m = <output id="mean-value"></output></label>
            <input id="free-mean" type="range" min="-3" max="3" step=".25" value="1"></div>
          <p id="experiment-result" aria-live="polite"></p>
        </section>
      </div>
      <div class="case-next"><span>${current.segue}</span>
      ${next?'<a class="btn primary" href="#path/'+next.key+'">'+next.label+'</a>':'<a class="btn primary" href="#path/iterate">回看迭代</a>'}</div>
    </section>
    ${exchangeExample()}
    <section class="return-chapters"><h2>回到教材，沿章节往下读</h2>
      <div class="step-links">${chapterStories.map((s,i)=>'<a class="study-step" href="#chapter/'+(i+1)+'"><span>'+chapters[i].label+' · '+chapters[i].title+'</span><b>'+s.question+'</b></a>').join("")}</div>
    </section></div>`;
}

function setupEquation(key) {
  const lab = document.querySelector(".equation-lab");
  lab.dataset.view = key || "iterate";
  lab.oninput = drawEquation;
  drawEquation();
}
function drawEquation() {
  const cv = document.getElementById("curve");
  if (!cv) return;
  const mode = cv.closest(".equation-lab").dataset.view;
  const value = id => Number(document.getElementById(id).value);
  const lambda = value("lambda"), c = value("rhs"), n = value("iterations");
  const m = value("free-mean"), singular = lambda === 1;
  const mean = singular ? m : c/(1-lambda);
  const hasSolution = !singular || c === 0;
  const iterating = mode === "iterate";
  const display = (id, text) => {document.getElementById(id).textContent = text};
  display("lambda-value",lambda.toFixed(2));
  display("iteration-value",n);
  display("mean-value",m.toFixed(2));
  document.getElementById("mean-row").hidden = !(singular && c===0 && !iterating);
  let iterate = 0;
  for(let k=0;k<n;k++) iterate = c+lambda*iterate;
  const curves = [{offset:c,name:"右端 g",color:"#9b6a40",dash:[5,4]}];
  if (hasSolution && !(singular && iterating)) curves.push({offset:mean,name:singular?"一个解 u":"解 u",color:"#17655a"});
  if (iterating) curves.push({offset:iterate,name:"第 "+n+" 次迭代",color:"#5469ab",dash:[3,3]});
  const scale = Math.max(2,...curves.map(curve=>Math.ceil(Math.abs(curve.offset)+1-1e-9)));
  const [g,w,h] = canvasSetup(cv);
  const x = t => 40+t*(w-57), y = v => h/2 - v*(h/2-24)/scale;
  g.font="12px Georgia,serif";
  g.fillStyle="#536e67";
  for (const tick of [-scale,0,scale]) {
    line(g,[[x(0),y(tick)],[x(1),y(tick)]],tick===0?"#7b9f92":"#d7e4dc");
    g.textAlign="right";
    g.fillText(String(tick),x(0)-6,y(tick)+4);
  }
  for (const t of [0,.25,.5,.75,1]) {
    line(g,[[x(t),y(-scale)],[x(t),y(scale)]],"#d8e3dd",.7);
    g.textAlign="center";
    g.fillText(String(t),x(t),h-6);
  }
  if(mode==="project" && hasSolution) line(g,[[x(0),y(mean)],[x(1),y(mean)]],"#17655a",1,[2,4]);
  for (const curve of curves) {
    const points=Array.from({length:201},(_,k)=>[x(k/200),y(curve.offset+Math.sin(k*Math.PI/100))]);
    line(g,points,curve.color,2.3,curve.dash);
  }
  document.getElementById("curve-key").innerHTML=curves.map(curve =>
    '<span style="--curve:'+curve.color+'">'+curve.name+'</span>').join("");
  let result;
  if (singular) {
    result = c===1 ? "平均值方程变成 0=1，方程无解。把 c 改成 0 再看。"
      : "平均值方程变成 0=0，每个常数 m 都给出一个解。" +
        (iterating?"从零出发，第一次迭代就停在 m=0 的解上。":"拖动 m 可以选出不同的解。");
  } else if (iterating) {
    result = "当前平均值 "+iterate.toFixed(3)+"，真解平均值 "+mean.toFixed(3)+"。"+
      (c===0?"从零出发，一步即到达解。":lambda===0?"第一次代入就得到解。":lambda<1?"每一步把误差乘以 "+lambda.toFixed(2)+"。":"从零出发，误差逐步增大，方程仍有唯一解。");
  } else if(mode==="spectrum") {
    const gain = 1/Math.abs(1-lambda);
    result = "平均值误差放大 "+gain.toFixed(2)+" 倍，零均值部分保持原样。逆算子范数为 "+Math.max(1,gain).toFixed(2)+"。";
  } else {
    result = "解的平均值 m = "+mean.toFixed(2)+"。"+(mean===c?"两条曲线完全重合。":"解与右端的竖直差为 "+(mean-c).toFixed(2)+"。")+
      (mode==="project"?"横向虚线标出 m。":"把 λ 移到 1 检查解的存在性。");
  }
  display("experiment-result",result);
  cv.setAttribute("aria-label","λ="+lambda+"，c="+c+"。"+result);
}

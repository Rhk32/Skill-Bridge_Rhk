const SkillRegistry=(()=>{
    const rows=[
        ['programming.cpp','C++ programming','C++ programming',[],[],40],
        ['programming.cpp.flow','Control flow and functions','Control flow ও function',['programming.cpp'],[],20],
        ['programming.cpp.references','Values and references','Value ও reference',['programming.cpp.flow'],[],20],
        ['programming.cpp.ownership','Lifetime, RAII and ownership','Lifetime, RAII ও ownership',['programming.cpp.references'],['RAII','smart pointers'],25],
        ['programming.java','Java','Java',[],[],40],['programming.python','Python','Python',[],[],30],
        ['programming.javascript','JavaScript','JavaScript',[],['JS'],30],['web.html-css','HTML and CSS','HTML ও CSS',[],[],25],
        ['programming.mobile','Mobile application programming','mobile app programming',[],[],40],
        ['dsa.binary-search','Searching and binary search','Searching ও binary search',['programming.cpp.flow'],['binary search'],15],
        ['dsa.structures','Data structures and complexity','Data structure ও complexity',['programming.cpp.flow'],[],30],
        ['dsa.graphs','Graphs and traversal','Graph ও traversal',['dsa.structures'],['BFS'],30],
        ['dsa.dp','Dynamic programming','dynamic programming',['dsa.structures'],['memoization'],30],
        ['testing.bounds','Bounds and memory safety','Bounds ও memory safety',['programming.cpp.references'],[],15],
        ['testing.unit-testing','Testing and test design','Testing ও test design',[],['unit testing','tests','testing'],20],
        ['testing.regression','Regression testing','regression testing',['testing.unit-testing'],[],12],
        ['testing.performance','Performance investigation','কোড কেন ধীর তা খুঁজে বের করা',['testing.unit-testing'],['profiling'],15],
        ['version-control.git','Git snapshots','Git snapshot',[],['Git'],10],
        ['version-control.collaboration','Branches and collaboration','Branch ও একসঙ্গে কাজ করা',['version-control.git'],[],15],
        ['version-control.recovery','Safe shared-history recovery','সবার ব্যবহার করা history নিরাপদে ঠিক করা',['version-control.collaboration'],['git revert'],12],
        ['database.sql','SQL and relational data','SQL ও relational data',[],['SQL'],30],
        ['database.postgresql','PostgreSQL','PostgreSQL',['database.sql'],['Postgres'],20],
        ['networking.http','HTTP','HTTP',[],['HTTP'],12],
        ['backend.rest-api','REST API development','REST API বানানো',['networking.http'],['RESTful APIs','REST API'],30],
        ['backend.spring-boot','Spring Boot','Spring Boot',['programming.java','backend.rest-api'],[],35],
        ['security.authentication','Authentication and access control','লগইন ও কে কী দেখতে পারবে তা ঠিক করা',['networking.http'],[],25],
        ['systems.linux','Linux environments','Linux environment',[],['Linux'],20],
        ['infrastructure.docker','Docker','Docker',['systems.linux'],['Docker'],20],
        ['infrastructure.ci','Continuous integration','continuous integration',['version-control.collaboration','testing.unit-testing'],['CI','CI/CD'],15],
        ['infrastructure.github-actions','GitHub Actions','GitHub Actions',['infrastructure.ci'],['GitHub Actions'],15],
        ['infrastructure.pipelines','Data pipelines','data pipeline',['database.sql','programming.python'],[],30],
        ['math.statistics','Probability and statistics','Probability ও statistics',[],[],35],
        ['math.linear-algebra','Linear algebra','linear algebra',[],[],35],
        ['data.evaluation','Data/model evaluation','Data ও model যাচাই করা',['math.statistics'],[],25]
    ];
    const skills=rows.map(([id,en,bn,prerequisites,aliases,hours])=>({id,name:{en,bn},category:id.split('.')[0],prerequisites,aliases,estimateHours:hours}));
    const aliases=new Map(skills.flatMap(s=>[s.id,s.name.en,...s.aliases].map(a=>[a.toLowerCase(),s.id])));
    const tagMap={
        variables:'programming.cpp.flow',conditionals:'programming.cpp.flow',loops:'programming.cpp.flow','value-parameters':'programming.cpp.references',
        'reference-parameters':'programming.cpp.references','pointer-aliasing':'programming.cpp.references','vector-copy':'programming.cpp.references','const-reference':'programming.cpp.references',
        'object-lifetime':'programming.cpp.ownership',raii:'programming.cpp.ownership','unique-ownership':'programming.cpp.ownership','const-design':'programming.cpp.ownership',
        'linear-search':'dsa.binary-search','array-access':'dsa.structures','sorting-order':'dsa.binary-search','single-pass':'dsa.structures','binary-search':'dsa.binary-search',hashing:'dsa.structures',queue:'dsa.structures','two-pointers':'dsa.binary-search',
        'unweighted-graphs':'dsa.graphs','dynamic-programming':'dsa.dp',constraints:'dsa.structures','dp-space':'dsa.dp',
        syntax:'testing.unit-testing','integer-division':'testing.unit-testing','assignment-condition':'testing.unit-testing','trace-loop':'testing.unit-testing',bounds:'testing.bounds','boundary-tests':'testing.unit-testing','empty-input':'testing.bounds','independent-oracle':'testing.unit-testing','iterator-invalidation':'testing.bounds',regression:'testing.regression','performance-debugging':'testing.performance','memory-safety':'testing.bounds',
        staging:'version-control.git','commit-snapshot':'version-control.git','inspect-status':'version-control.git','local-commit':'version-control.git',branches:'version-control.collaboration','merge-conflicts':'version-control.collaboration','remote-fetch':'version-control.collaboration','pull-request':'version-control.collaboration','published-recovery':'version-control.recovery','ci-workflow':'infrastructure.ci','safe-local-recovery':'version-control.recovery','review-safety':'version-control.collaboration'
    };
    const resources={
        'programming.cpp':{topicId:'cpp.references',lessonId:'cpp_basics',partial:true},
        'programming.cpp.references':{topicId:'cpp.references',lessonId:'cpp_basics'},
        'dsa.binary-search':{topicId:'dsa.search',lessonId:'dsa'},
        'dsa.structures':{topicId:'dsa.structures',lessonId:'dsa',partial:true},
        'testing.bounds':{topicId:'debug.bounds',lessonId:'debugging',partial:true},
        'testing.unit-testing':{topicId:'debug.tests',lessonId:'debugging',partial:true},
        'version-control.git':{topicId:'git.snapshots',lessonId:'git'},
        'version-control.collaboration':{topicId:'git.branches',lessonId:'git',partial:true},
        'programming.cpp.flow':{topicId:'cpp.flow',lessonId:'cpp_flow'},
        'programming.java':{topicId:'java.objects',lessonId:'java_objects',partial:true},
        'dsa.graphs':{topicId:'dsa.graphs',lessonId:'dsa_graphs'},
        'testing.regression':{topicId:'testing.general',lessonId:'testing_general'},
        'database.sql':{topicId:'data.sql',lessonId:'sql_basics'},
        'networking.http':{topicId:'network.http',lessonId:'http_basics'},
        'backend.rest-api':{topicId:'api.rest-basics',lessonId:'rest_api_basics',partial:true},
        'dsa.dp':{topicId:'dsa.dynamic',lessonId:'dsa_dynamic'},
        'web.html-css':{topicId:'web.basics',lessonId:'web_basics',partial:true},
        'security.authentication':{topicId:'api.auth-testing',lessonId:'rest_auth_testing',partial:true},
        'infrastructure.docker':{topicId:'delivery.docker-ci',lessonId:'delivery_docker_ci',partial:true},
        'infrastructure.ci':{topicId:'delivery.docker-ci',lessonId:'delivery_docker_ci',partial:true},
        'systems.linux':{topicId:'linux.shell',lessonId:'linux_shell',partial:true}
    };
    const normalize=s=>typeof s==='string'?aliases.get(s.trim().toLowerCase())||null:null;
    return {version:1,skills,tagMap,resources,normalize};
})();
if(typeof module!=='undefined')module.exports=SkillRegistry;

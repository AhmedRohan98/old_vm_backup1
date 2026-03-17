// modules =================================================
const express = require('express');
const path = require('path');
// const { Client } = require('pg');
const bodyParser = require('body-parser'); // Middleware 

var ActiveDirectory = require('activedirectory');

var config = { url: 'ldap://mobilink.net.pk',
               baseDN: 'dc=mobilink,dc=net,dc=pk',
              //  username: 'Mobilink\shahid.mahmud',
              //  password: 'PuC6?w0C' }
}
               
let app = express();
// set our port
const port = 80;
app.set("view engine", "ejs");

app.use(bodyParser.urlencoded({extended:true}))
app.use(bodyParser.json())



app.use(express.static(path.join(__dirname, "public")));

app.listen(port, () => console.log(`JAZZ app listening on port ${port}!`));


var ad = new ActiveDirectory(config);
  var userData={
    "shahid.mahmud":{
      email:'anything',        
    },
    "naveed.tufail":{
      email:'anything',        
    },
  "ahmed.mujtaba":{
      email:'anything',        
    },
  "danyal.ali":{
      email:'anything',        
    },
  "muhammad.harris2":{
  email:'anything',        
  },
  "muhammad.hassaan1":{
  email:'anything',        
  },
  "mohsin.malik":{
  email:'anything',        
  },
  "saad.haider":{
  email:'anything',        
  },
  "shafiq.ahmad":{
  email:'anything',        
  },
  "waseem.choudary":{
  email:'anything',        
  },
  "zuhair.abdullah":{
    email:'anything',        
  },
  "saqib.sohail":{
    email:'anything',        
  }, 
  "aurang.zaib":{
    email:'anything',        
  }, 
  "abdul.usmani":{
    email:'anything',        
  }, 
  "ahmed.mujtaba":{
    email:'anything',        
  }, 
  "ahsan.shahzad":{
    email:'anything',        
  }, 
  "asad.habib":{
    email:'anything',        
  }, 
  "asif.hussain":{
    email:'anything',        
  }, 
  "beenish.wajih":{
    email:'anything',        
  },
  "danyal.ali":{
    email:'anything',        
  }, 
  "ehsan.qureshi":{
    email:'anything',        
  }, 
  "ejaz.ahmed":{
    email:'anything',        
  }, 
  "farhan.hassan":{
    email:'anything',        
  }, 
  "farhan.tariq":{
    email:'anything',        
  }, 
  "fatima.amir":{
    email:'anything',        
  }, 
  "hamid.zia":{
    email:'anything',        
  }, 
  "husnain.ahmad":{
    email:'anything',        
  }, 
  "imran.nazir":{
    email:'anything',        
  },
  "jawad.bashir":{
    email:'anything',        
  }, 
  "kamal.hussain":{
    email:'anything',        
  }, 
  "maryam.khalid":{
    email:'anything',        
  },
  "mohsin.malik":{
    email:'anything',        
  }, 
  "muhammad.ali8":{
    email:'anything',        
  }, 
  "muhammad.asad6":{
    email:'anything',        
  }, 
  "muhammad.harris2":{
    email:'anything',        
  }, 
  "muhammad.hassaan1":{
    email:'anything',        
  }, 
  "omair.alam":{
    email:'anything',        
  }, 
  "qasim.zubair":{
    email:'anything',        
  }, 
  "saad.haider":{
    email:'anything',        
  }, 
  "saad.saeed":{
    email:'anything',        
  },      
  "shafiq.ahmad":{
    email:'anything',        
  }, 
  "shahbaz.asghar":{
    email:'anything',        
  }, 
  "waqas.akhter":{
    email:'anything',        
  }, 
  "waqqas.mahboob":{
    email:'anything',        
  }, 
  "waseem.choudary":{
    email:'anything',        
  }, 
  "waseem.naqvi":{
    email:'anything',        
  }, 
  "waseem.sarwar":{
    email:'anything',        
  }, 
  "abdullah.akmal":{
    email:'anything',        
  }, 
  "zuhair.anjum":{
    email:'anything',        
  },
  "jawad.bashir":{
    email:'anything',        
  },
  "usman.ali19":{
    email:'anything',        
  },
  "shahid.mahmud":{
    email:'anything',        
  },
  "naveed.tufail":{
      email:'anything',        
  }
  //"tec-txn-fibermap":{
 //   email:'anything',        
  //}
  };

// ahmed.mujtaba@jazz.com.pk
// danyal.ali@jazz.com.pk
// haseeb.aslam1@jazz.com.pk
// muhammad.harris2@jazz.com.pk
// muhammad.hassaan1@jazz.com.pk
// mohsin.malik@jazz.com.pk
// saad.haider@jazz.com.pk
// shafia.jehangir@jazz.com.pk
// shafiq.ahmad@jazz.com.pk
// waseem.choudary@jazz.com.pk
// zuhair.abdullah@jazz.com.pk
  
global.userAccess='false'

app.post("/login", (req, res) => {
  let email = req.body.email;  
  let password = req.body.password;
  
  //console.log('in the function');
  console.log(userData.hasOwnProperty(email));
  if(userData.hasOwnProperty(email)){
    email = "Mobilink\\"+email;
    console.log(email);
    var auth = authenticate(email,password,res)
    // console.log(auth)
    // if(auth)
    //   {
    //     global.userAccess='granted'
    //     res.render('index'); // index refers to index.ejs
    //   }else{
    //     global.userAccess='false'
    //   }
  }
  else {
    global.userAccess='false'
    res.redirect('/');
  }
    
   
});

app.post("/logout", (req, res) => {
   global.userAccess='false'
   res.render("login",{permission:"false"}); 
    
});

app.post("/home", async (req, res) => {
  // res.sendFile(__dirname + '/static/login.html');
  
  // if(global.userAccess=='granted'){
    console.log(req.body.permission)
    res.render("home",{permission: req.body.permission});  
  // }else{
    // res.render("login");
  // }
  
});

app.get("/", async (req, res) => {
  // res.sendFile(__dirname + '/static/login.html');
  if(global.userAccess=='granted'){
    res.render("home",{permission:"false"});  
  }else{
    res.render("login");
  }
  
});

// app.get("/login", async (req, res) => {
//   // res.sendFile(__dirname + '/login');
//   res.render("login");
// });

app.post("/index", async (req, res) => {
  // res.sendFile(__dirname + '/login');
  console.log(req.body.permission);
  res.render("index",{permission: req.body.permission});
});

app.post("/live", async (req, res) => {
  // res.sendFile(__dirname + '/login');
  res.render("live",{permission: req.body.permission});
});




function authenticate(username,password,res){
  var authen = false;
    ad.authenticate(username, password, function(err, auth) {
      if (err) {
        console.log('ERROR: '+JSON.stringify(err));
        global.userAccess='false'
        authen = false;
        return false;
      }
      
      if (auth) {
        
        console.log('Authenticated!');
        global.userAccess='granted'
        res.render('home',{permission:"granted"}); // index refers to index.ejs
        authen = true;
        return true
      }
      else {
        
        console.log('Authentication failed!');
        global.userAccess='false'
        authen = false;
        return falsel;
      }
    });
    setTimeout(function(){
      console.log(authen)
      return authen;
    },2000)
  }


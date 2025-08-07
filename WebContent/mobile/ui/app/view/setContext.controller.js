sap.ui.controller("app.view.setContext", {


	logout : function(oEvent){

        var loginoutData = {};
        loginoutData.sessionId = sessionId;
        capaModel.create("/createlogouttimeupdate", loginoutData,
                null, function(d, response) {
                  if (typeof d === "undefined") {
                    alert("Some Thing went wrong..." + d);
                  } else {
                    oEvent.getSource().destroy();
                    sap.ui.getCore().applyChanges();
                    document.location.reload(true);
                  }
                }, function() {
                  alert("Session Logout Updation Failure-");
                });
        sessionId = '';
        sessionUserId = '';

      
	}


});


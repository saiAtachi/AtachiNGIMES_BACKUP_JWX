sap.ui.controller("com.atachi.base.designer.appuser.appuser_explore", {
    // this function is use to maintain login and logout session.
    handleExitShell: function(oEvent) {
        var loginoutData = {};
        loginoutData.sessionId = sessionId;
        console.log("sessionId", sessionId);
        capaModel.create("/createlogouttimeupdate", loginoutData, null, function(d, response) {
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
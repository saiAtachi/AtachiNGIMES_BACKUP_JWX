sap.ui.jsview("app.view.dcsAction", {

	getControllerName: function() {
		return "app.view.dcsAction";
	},
	
	createContent : function(oController) {
		
		// create login
		console.log('Inside dcsAction view');
		//var msgText = new sap.m.Text();
		var dcsActionPage = new sap.m.Page({
		        title:"DCS Action",
		        content: getControls()
		          });
		
        return dcsActionPage;
        
        function getControls() {
          var vbox = new sap.m.FlexBox({
                  items: [
                          dcsUnitLabel = new sap.m.Label({text:"Unit Number:"}),
                          selectDCSActionInput = new sap.m.ComboBox("selectDCSAction"),
                
                testStatusTable = new sap.m.Table("testTable",{
                  growing : true,
                  growingThreshold: 2,
                  inset : false,
                  mode: "SingleSelectLeft",
                  showUnread : true,
                  growingScrollToLoad : false
                  //selectionChange:oController.onRowSelect
                  })
                
                  ],
                  direction:"Column",
                  justifyContent: sap.m.FlexJustifyContent.Start,
                  alignItems: sap.m.FlexAlignItems.Center
          });
          
          return vbox;
          
        }
		
	}
});
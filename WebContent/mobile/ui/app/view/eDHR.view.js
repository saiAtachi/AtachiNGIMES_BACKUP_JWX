sap.ui.jsview("app.view.eDHR", {

	getControllerName: function() {
		return "app.view.eDHR";
	},
	
	createContent : function(oController) {
		
		
		
		
		
		
		
		
		var DHRPage = new sap.m.Page({
			  showNavButton: true,
			  title:"EDHR ["+SHOPFLOOR_OPERATION_NAME+"]" + "[" +ACTIVE_CONFIGURATION_OBJ.ConfigurationName+"]",
			  footer: oFooter,
	      navButtonTap: function()
	      {
	    	  if(saveLaunchPad!="" ){
	    		   console.log("in if");
					app.to("launchPad");
				}
				else{
					console.log("in else 1");
					initial();
					//DHRPage = null; 
					
					/*eDHRUnitNumber.setValue('');
					eDHROrderNumber.setText('');
					eDHROrderItemNumber.setText('');
					eDHROrderDate.setText('');*/
					/*screenAction.removeAllItems();
					screenAction.addItem(eDHRUnitLabel);
					screenAction.addItem(eDHRUnitNumber);
					screenAction.addItem(eDHROrderLabel);
					screenAction.addItem(eDHROrderNumber);
					screenAction.addItem(eDHROrderItemLabel);
					screenAction.addItem(eDHROrderItemNumber);
					screenAction.addItem(eDHROrderDateLabel);
					screenAction.addItem(eDHROrderDate);
					screenAction.addItem(selecteDHRLabel);
					screenAction.addItem(selecteDHRInput);
					screenAction.addItem(selectEDHR);*/
					console.log("in else");
				app.to("screenSelection");
				}
	      },
	      content: getControls()
	        }).addStyleClass("BackgroundStyle");

			//return DHRPage;
			/*var schrlco = new sap.m.ScrollContainer({
				  vertical : true,
				  horizontal : true,
				  width : "100%",
				  height : "100%"
				 
				  });
				 
				  schrlco.addContent(DHRPage);*/
				 
				 // return (schrlco);
		function getControls() {
			 //initial();
			  vbox = new sap.m.FlexBox("edhrHistory", {
				items : [ eDHRUnitLabel = new sap.m.Text({
					text : "Unit Number:"				
				}).addStyleClass("label1"), 
				eDHRUnitNumber = new sap.m.SearchField({
					placeholder : "Enter Unit Number",
					liveChange : searcheDHR,
					width:'250px'
				}), 
				eDHROrderLabel = new sap.m.Text({
					text : "Order Number :"
				}).addStyleClass("label1"),
				eDHROrderNumber = new sap.m.Text().addStyleClass("label2"),
				eDHROrderItemLabel = new sap.m.Text({
					text : "Order Item Number :"
				}).addStyleClass("label1"), 
				eDHROrderItemNumber = new sap.m.Text().addStyleClass("label2"),
				eDHROrderDateLabel = new sap.m.Text({
					text : "Planned Completion Date :"
				}).addStyleClass("label1"), 
				eDHROrderDate = new sap.m.Text().addStyleClass("label2"),
				selecteDHRLabel = new sap.m.Text({
					text : "Select eDHR :"
				}).addStyleClass("label1"),
				selecteDHRInput = new sap.m.Select({
					placeholder: 'Select eDHR',
					width:'250px',
					items : getFields()
					//,selectionChange : searchDetails
				}), selectEDHR = new sap.m.Button({
					text : 'GO',
					type : sap.m.ButtonType.Accept,
					press : searchDetails
				}).addStyleClass("buttonStyle")

				],
				direction : "Column",
				justifyContent : sap.m.FlexJustifyContent.SpaceAround,
				alignItems : sap.m.FlexAlignItems.Center,
				fitContainer : true
			});
			
			return vbox;

		}

		
		
		return DHRPage;
		
			
	}
	 
});


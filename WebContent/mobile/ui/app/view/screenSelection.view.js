sap.ui.jsview("app.view.screenSelection", {

	getControllerName: function() {
		return "app.view.screenSelection";
	},
	
	createContent : function(oController) {

		
		var screenPage = new sap.m.Page({
		        title:"Select Screen",
		       
		       // showLogout: true,
		        footer: oFooter
		     /*   logout: function()
            {
		        	alert('logout clicked');
            }*/,
		        content: getControls()
		          }).addStyleClass("BackgroundStyle");
	
		//screenPage.setIcon("img/content.jpg");
        return screenPage;
        
        function getControls() {
          var vbox = new sap.m.VBox({
                  items: [
                          new sap.m.Image({
				        			src:"app/img/logo2.png"
				        		}).addStyleClass("paddingAll"),
				        		
				        		new sap.m.Button({
							        	
				        			 text : 'LaunchPad',
				        			 press : function(){
				        				 var launchPage=sap.ui.getCore().byId("launchPad");
				        	 				if(launchPage === undefined){
				        				 launchPage = sap.ui.view({id:"launchPad", viewName:"app.view.launchPad", type:sap.ui.core.mvc.ViewType.JS});
				        					capApp.addPage(launchPage);
				        					saveLaunchPad=[];
				        				saveLaunchPad=launchPage;
				        				console.log("saveLaunchPad====>",saveLaunchPad);
				        	 				}
				        	 				saveLaunchPad=launchPage;
				        	 				app.to('launchPad');
				        			 },
				        			 type: sap.m.ButtonType.Accept
				        		 }).addStyleClass("buttonStyle"),
						         
						        
		           
                           screenNameInput = new sap.m.Select("screenName",{placeholder: "Select Screen", width:"250px",
                             items: [ new sap.ui.core.ListItem("Screen20",{text: "Create Work Order Lot"}),
                                      new sap.ui.core.ListItem("Screen21",{text: "Create MTS Unit"}),
                                      new sap.ui.core.ListItem("Screen1",{text: "Standard Transactions"}),
                                      new sap.ui.core.ListItem("Screen2",{text: "Consumption"}),
                                      new sap.ui.core.ListItem("Screen3",{text: "Data Collection"}),
                                      new sap.ui.core.ListItem("Screen4",{text: "Checklist"}),
                                    // new sap.ui.core.ListItem("Screen5",{text: "Manufacturing Order"}),
                                     new sap.ui.core.ListItem("Screen6",{text: "eDHR"}),
                                     new sap.ui.core.ListItem("Screen23",{text: "WorkOrder History"}),
                                     new sap.ui.core.ListItem("Screen8",{text: "Analytics"}),
                                     new sap.ui.core.ListItem("Screen9",{text: "Lot History"}),/*
                             		 new sap.ui.core.ListItem("Screen11",{text: "Manufacturing Order"}),
                             		 new sap.ui.core.ListItem("Screen12",{text: "Equipment Maintenance Log"}),*/
                             		 new sap.ui.core.ListItem("Screen25",{text: "NCR Log"}),
                             		 new sap.ui.core.ListItem("Screen14",{text: "Receiving Material Sampling"}),
                             		/* new sap.ui.core.ListItem("Screen15",{text: "Cockpit"}),*/
                             		 new sap.ui.core.ListItem("Screen16",{text: "Genealogy"}),
                                     new sap.ui.core.ListItem("Screen10",{text: "Manufacturing Order"}),
                         	   		 new sap.ui.core.ListItem("Screen11",{text: "Equipment Maintenance Log"}),
                         	   	     new sap.ui.core.ListItem("Screen30",{text: "EquipmentLog History"}),
                         	   		 new sap.ui.core.ListItem("Screen12",{text: "WIP"}),
                         	 		 new sap.ui.core.ListItem("Screen13",{text: "Material Receiving"}), 
                         	 		 new sap.ui.core.ListItem("Screen29",{text: "Material Master Storage"}), 
                             		 new sap.ui.core.ListItem("Screen17",{text: "Lot Loss/Gain"}),
                             		 new sap.ui.core.ListItem("Screen18",{text: "Lot Split"}),
                             		 new sap.ui.core.ListItem("Screen19",{text: "Lot Merging"}),
                             		 new sap.ui.core.ListItem("Screen22",{text: "Box Contents"}),
                             		 new sap.ui.core.ListItem("Screen24",{text: "Weighing and Dispensing"}),     
                             		new sap.ui.core.ListItem("Screen26",{text: "Finished Weighing and Dispensing"}),     
                             		new sap.ui.core.ListItem("Screen27",{text: "Finished Goods Sampling"}),
                             		new sap.ui.core.ListItem("Screen28",{text: "Finished Material Master Storage"}),
                                     new sap.ui.core.ListItem("Screen7",{text: "Change Context"}),
                                     new sap.ui.core.ListItem("Screen31",{text: "Word Online"}),
                                     new sap.ui.core.ListItem("Screen32",{text: "Employee Expenses"}),
                                     new sap.ui.core.ListItem("Screen33",{text: "Expenses Report"}),
                                     new sap.ui.core.ListItem("Screen34",{text: "OEE"}),
                                     new sap.ui.core.ListItem("Screen35",{text: "Dash Board"}),
                                     new sap.ui.core.ListItem("Screen36",{text: "Sensor Data History"})
                             
                             ]}), 
                           
                new sap.m.Button({text: 'GO', 
                  type: sap.m.ButtonType.Accept,
                  press: oController.changeScreen
                }).addStyleClass("buttonStyle"),
               
		      
                  ],
                  justifyContent: sap.m.FlexJustifyContent.Start,
                  alignItems: sap.m.FlexAlignItems.Center
          });
         
           return vbox;

          }
     
        function getFields(){
            var items = [new sap.ui.core.ListItem("Screen20",{text: "Create Work Order Lot"}),
                         new sap.ui.core.ListItem("Screen21",{text: "Create MTS Unit"}),
                         
                         
            new sap.ui.core.ListItem("Screen1",{text: "Standard Transactions"}),
            new sap.ui.core.ListItem("Screen2",{text: "Consumption"}),
            new sap.ui.core.ListItem("Screen3",{text: "Data Collection"}),
            new sap.ui.core.ListItem("Screen5",{text: "Manufacturing Order"}),
            new sap.ui.core.ListItem("Screen6",{text: "eDHR"}),
            new sap.ui.core.ListItem("Screen23",{text: "WorkOrder History"}),
            new sap.ui.core.ListItem("Screen7",{text: "Change Context"}),
            new sap.ui.core.ListItem("Screen8",{text: "Chart"}),
            new sap.ui.core.ListItem("Screen25",{text: "NCR Log"}),
            new sap.ui.core.ListItem("Screen10",{text: "Manufacturing Order"}),
	   		 new sap.ui.core.ListItem("Screen11",{text: "Equipment Maintenance Log"}),
	   		 new sap.ui.core.ListItem("Screen30",{text: "EquipmentLog History"}),
	   		 new sap.ui.core.ListItem("Screen12",{text: "WIP"}),
	 		 new sap.ui.core.ListItem("Screen13",{text: "Material Receiving"}),
	 		 new sap.ui.core.ListItem("Screen14",{text: "Receiving Material Sampling"}),
	 		  /*new sap.ui.core.ListItem("Screen15",{text: "Cockpit"}),
	 		 new sap.ui.core.ListItem("Screen16",{text: "Genealogy"}),*/
	 		 new sap.ui.core.ListItem("Screen29",{text: "Material Master Storage"}), 
	 		 new sap.ui.core.ListItem("Screen17",{text: "Lot Loss/Gain"}),
	 		 new sap.ui.core.ListItem("Screen18",{text: "Lot Split"}),
	 		 new sap.ui.core.ListItem("Screen19",{text: "Lot Merging"}),
             new sap.ui.core.ListItem("Screen22",{text: "Box Contents"}),
             new sap.ui.core.ListItem("Screen24",{text: "Weighing and Dispensing"}),
             new sap.ui.core.ListItem("Screen26",{text: "Finished Weighing and Dispensing"}),
             new sap.ui.core.ListItem("Screen27",{text: "Finished Goods Sampling"}),
             new sap.ui.core.ListItem("Screen28",{text: "Finished Material Master Storage"}),
             new sap.ui.core.ListItem("Screen32",{text: "Employee Expenses"}),
             new sap.ui.core.ListItem("Screen33",{text: "Expenses Report"}),
             new sap.ui.core.ListItem("Screen34",{text: "OEE"}),
             
            new sap.ui.core.ListItem("Screen4",{text: "Checklist"}) 

          ];
          return items;
        }
        
		
	}
});
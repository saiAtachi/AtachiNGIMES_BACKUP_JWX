sap.ui.jsview("app.view.manufacturingOrder", {

	getControllerName: function() {
		return "app.view.manufacturingOrder";
	},

	createContent : function(oController) {

		var manufacturePage = new sap.m.Page({
			showNavButton: true,
			footer: oFooter,
			title:"Manufacturing Order ["+SHOPFLOOR_OPERATION_NAME+"]" + "[" +ACTIVE_CONFIGURATION_OBJ.ConfigurationName+"]",
			navButtonTap: function()
			{
				 if(saveLaunchPad!="" ){
						app.to("launchPad");
					}
					else{
					app.to("screenSelection");
					}
			},
			content: getControls()
		}).addStyleClass("BackgroundStyle");

		return manufacturePage;

		function getControls() {
			var vbox = new sap.m.FlexBox({
				items: [
				        manfUnitLabel = new sap.m.Text({text:"Order Number:"}).addStyleClass("label1"),
				        manfUnitNumber = new sap.m.SearchField("manfOrderSearch",{placeholder:"Enter Order Number"
				        	,liveChange:oController.searchHistory
				        }),

				        plannedDateLabel = new sap.m.Text({text:"Planned Completion Date :"}).addStyleClass("label1"),
				        manfrplannedDate = new sap.m.Text("plannedDate").addStyleClass("label2"),

				        manfDeliveryDateLabel = new sap.m.Text({text:"Delivery Date :"}).addStyleClass("label1"),
				        manfDeliveryDate = new sap.m.Text("manfDeliveryDate").addStyleClass("label2"),
				        panel =   new sap.m.Panel({
                            //headerText: "Standard Transactions",
                            content: [
				        manfTable = new sap.m.Table("manfTable",{
				        	growing : true,
				        	width : "800px",
				        	growingThreshold: 4,
				        	inset : false,
				        	mode: "SingleSelectLeft", 
				        	showUnread : true,
				        	growingScrollToLoad : false,
				        }),
				        ],
                        width: screen.width+"px",
                       
                        }),
				        scroll = new sap.m.ScrollContainer({
							 width : screen.width+"px",
						     horizontal : true,
						     vertical : true,
						   	}),
						    scroll.addContent(manfTable),
				        ],
				        direction:"Column",
				        justifyContent: sap.m.FlexJustifyContent.SpaceAround,
				        alignItems: sap.m.FlexAlignItems.Center,
				        fitContainer: true
			});

			//adding columns to table

			manfTable.addColumn(new sap.m.Column({
				header: new sap.m.Label({text: "Unit No."}).addStyleClass("sapMListTbl sapMLabel"),
				hAlign : "Left",
				popinDisplay : "Inline",
				minScreenWidth : "XXSmall",
				width : "30%",
				//demandPopin : true
			}));  


			manfTable.addColumn(new sap.m.Column({
				header: new sap.m.Label({text: "Unit Status"}).addStyleClass("sapMListTbl sapMLabel"),
				hAlign : "Left",
				width : "30%",
				minScreenWidth : "XXSmall"
					//demandPopin : true
			}));

			manfTable.addColumn(new sap.m.Column({
				header: new sap.m.Label({text: "Unit Qty"}).addStyleClass("sapMListTbl sapMLabel"),
				hAlign : "Left",
				width : "20%",
				popinDisplay : "Inline",
				minScreenWidth : "XXSmall"
					//demandPopin : true
			}));

			manfTable.addColumn(new sap.m.Column({
				header: new sap.m.Label({text: "Operation"}).addStyleClass("sapMListTbl sapMLabel"),
				hAlign : "Left",
				width : "20%",
				popinDisplay : "Inline",
				minScreenWidth : "XXSmall",
				//demandPopin : true
			}));

			return vbox;

		}

	}
});
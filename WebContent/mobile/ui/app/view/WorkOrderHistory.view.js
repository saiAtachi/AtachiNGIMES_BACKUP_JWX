sap.ui.jsview("app.view.WorkOrderHistory", {

	getControllerName: function() {
		return "app.view.WorkOrderHistory";
	},

	createContent : function(oController) {
		
		workOrderHistoryPage = new sap.m.Page({
		
			 title:"WorkOrderHistory ["+SHOPFLOOR_OPERATION_NAME+"]" + "[" +ACTIVE_CONFIGURATION_OBJ.ConfigurationName+"]",
			showNavButton : true,
			footer : oFooter,
			navButtonTap : function() {
				if(saveLaunchPad!="" ){
					app.to("launchPad");
				}
				else{
				app.to("screenSelection"); 
				}

			},
			content : getControls()
		}).addStyleClass("BackgroundStyle");
		
		return workOrderHistoryPage;

		function getControls() {
			var vbox = new sap.m.VBox({
				
				items : [
				         searchWorkOrderLabel = new sap.m.Text( {
				        	 text : "Search Work Order:",
				        	 
				         }).addStyleClass("label1"),
				         
				        workOrderNumberSearch = new sap.m.SearchField("workOrderNumberSearch",{
				        	 placeholder : "Enter Work Order Number",	 width : "250px",
				        	 
				        	 liveChange :function(){
				        		 
				        	

				        		 onChangeWorkOrderNumber(workOrderNumberSearch.getValue());
				        		
				        	 }
				        
				         }),
				         
         
				      
				         WorkOrderNumberPanel =   new sap.m.Panel({
                             
				        	 content: [ 
				        	           WONumberTable = new sap.m.Table("WONumberTable",{
				      				   growing : true,
				      				   growingThreshold: 10,
				      				   width : "1200px",
				      				   inset : false,
				      				   mode: "SingleSelectLeft",
				      				   showUnread : true,
				      				  growingScrollToLoad : true,
				      				   })
			                     ],
			                     width : screen.width+"px",
			                       
			            }),
		            scroll = new sap.m.ScrollContainer({
		 				  
		            	 width : screen.width+"px",
                        horizontal : true,
                        vertical : true,
		            }),
				 	scroll.addContent(WONumberTable),

				 	],
				    justifyContent : sap.m.FlexJustifyContent.Start,
				    alignItems : sap.m.FlexAlignItems.Center
			});
			
			WONumberTable.addColumn(new sap.m.Column({
		      header: new sap.m.Label({text: "OrderNumber"}).addStyleClass("sapMListTbl sapMLabel"),
		      hAlign : "Left",
		      popinDisplay : "Inline",
		      minScreenWidth : "XXSmall",
		      width : "60%",
		      //demandPopin : true
			 })); 
			
			WONumberTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "PartName"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "70%",
			      //demandPopin : true
				 })); 

			
			WONumberTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "PartRevision"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "70%",
			      //demandPopin : true
				 })); 

			
			WONumberTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "Originator"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "60%",
			      //demandPopin : true
				 })); 

			
			WONumberTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "Approver"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "100%",
			      //demandPopin : true
				 })); 

			
			WONumberTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "CreationTime"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "100%",
			      //demandPopin : true
				 })); 

			
			WONumberTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "ModifiedTime"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "50%",
			      //demandPopin : true
				 })); 

			
			WONumberTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "Status"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "50%",
			      //demandPopin : true
				 })); 

			
			WONumberTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "CurrentOperationName"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "70%",
			      //demandPopin : true
				 })); 
				//Controller.intializeActions();
				


	WONumberTableTemplate = new sap.m.ColumnListItem({
		type : "Navigation",
		unread : false,
		vAlign : "Middle",
		cells : [
		         new sap.m.Text({
		        	 text : "{OrderNumber}",
		        	 wrapping : false
		         }),
		         new sap.m.Text({
		        	 text: "{PartName}",
		        	 wrapping : false
		         }),
		         new sap.m.Text({
		        	 text: "{PartRevision}",
		        	 wrapping : false
		         }), 
		         new sap.m.Text({
		        	 text: "{Originator}",
		        	 wrapping : false
		         }),
		         new sap.m.Text({
		        	 text: "{Approver}",
		        	 wrapping : false
		         }),
		         new sap.m.Text({
		        	 text: "{CreationTime}",
		        	 wrapping : false
		         }),
		         new sap.m.Text({
		        	 text: "{ModifiedTime}",
		        	 wrapping : false
		         }),
		         new sap.m.Text({
		        	 text: "{Status}",
		        	 wrapping : false
		         }),
		         new sap.m.Text({
		        	 text: "{CurrentOperationName}",
		        	 wrapping : false
		         })
		         ]
	});

	
	function onChangeWorkOrderNumber(wonumber) {
		
		var viewData = {};
		viewData.EntityName = "WorkOrderApprovalHistory";
		viewData.Condition = [{ColumnName :"OrderNumber",Value : wonumber,ConType:"like"}];
		viewData.OrderBy = [ {ColumnName : "CreationTime",Desc:true}];
		
		$.ajax({
			type : "POST",
			url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
			contentType : "application/json",
			data : JSON.stringify(viewData),dataType : "json",
			success : function(Datavalue) 
			{   
				var oModel =new sap.ui.model.json.JSONModel();
				if(Datavalue.length>0){
				oModel.setData({contextRows: Datavalue});
				WONumberTable.setModel(oModel);
				WONumberTable.bindAggregation("items", { path: "/contextRows", template : WONumberTableTemplate});
				}
				else
					sap.m.MessageToast.show("Invalid Work Order Number");
			},error : function(response) {
				console.log("Request Failed==>",response);
				if (response.responseText.indexOf('<html>') == -1)
					console.log(JSON.stringify(response.responseText));
				else
					console.log("Invalid Service Name");
			}
		});	

	}


	


return vbox;
	}
	}
});



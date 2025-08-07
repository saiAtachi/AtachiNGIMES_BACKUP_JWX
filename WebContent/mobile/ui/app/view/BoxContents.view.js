sap.ui.jsview("app.view.BoxContents", {

	getControllerName: function() {
		return "app.view.BoxContents";
	},

	createContent : function(oController) {
		
		boxContentsPage = new sap.m.Page({
		
			 title:"BoxContents ["+SHOPFLOOR_OPERATION_NAME+"]" + "[" +ACTIVE_CONFIGURATION_OBJ.ConfigurationName+"]",
			showNavButton : true,
			footer : oFooter,
			navButtonTap : function() {
				if(saveLaunchPad!="" ){
					console.log("In saveLaunchPad");
					app.to("launchPad");
				}
				else{
					console.log("In else saveLaunchPad");
					app.to("screenSelection"); 
				}

			},
			content : getControls()
		}).addStyleClass("BackgroundStyle");
		
		return boxContentsPage;

		function getControls() {
			
			var btnClicked='';
			var btnStatus= '';
			var btnSearchClicked = '';
			
			var vbox = new sap.m.VBox({
				
				items : [
				         boxNumberLabel = new sap.m.Text( {
				        	 text : "Box Number:",
				        	 
				         }).addStyleClass("label1"),
				         
				             
				         boxNumberTF = new sap.m.Input("boxNumberTF",{
				        	 placeholder : "Enter Box Number",
				        	 width : "250px"
				         }),
				         
				         unitNumberLabel = new sap.m.Text( {
				        	 text : "Unit Number:",
				        	 
				         }).addStyleClass("label1"),
				         
				         unitNumberTF = new sap.m.Input("unitNumberTF",{
				        	 placeholder : "Enter Unit Number",
				        	 width : "250px"
				         }),
				         
				         actionText = new sap.m.Text( {
				        	 text : "Select Action"
				         }).addStyleClass("label1"),
				         
				         boxTextInput = new sap.m.Select("boxTextInput",{
				        	 placeholder : "Select Action",
				        	 width : "250px",
				        	 height : '250px',
				        	 items: [
								        new sap.ui.core.ListItem({text: "Box Search"}),
								        new sap.ui.core.ListItem({text: "ReOpen"}),
								        new sap.ui.core.ListItem({text: "Close"}),
								        new sap.ui.core.ListItem({text: "New Box"}),
								        new sap.ui.core.ListItem({text: "Add"}),
								        new sap.ui.core.ListItem({text: "Remove"})
								     ]
			             }),
				         
			             new sap.m.Button({
				        	 text : 'GO',
				        	 press :function(){
				        		 clickdOnGo();
				        	 },
				        	 type: sap.m.ButtonType.Emphasized
				         }).addStyleClass("buttonStyle"),
				         
				         BoxContentPanel =   new sap.m.Panel({
                             
				        	 content: [ 
				        	           unitStatusDataTable = new sap.m.Table("unitStatusDataTable",{
				        	        	   title:"Box Content Details",
				      				   growing : true,
				      				   growingThreshold: 4,
				      				   width : "1300px",
				      				   inset : false,
				      				   mode: "SingleSelectLeft",
				      				   showUnread : true,
				      				   growingScrollToLoad : true,
				      				   })
			                     ],
			                     width : screen.width+"px",
			                       
			            }),scroll = new sap.m.ScrollContainer({
			 				  
			            	width : screen.width+"px",
	                        horizontal : true,
	                        vertical : true,
			            }),
					 	scroll.addContent(unitStatusDataTable),
			         BoxHisotryPanel =   new sap.m.Panel({
                         
			        	 content: [ 
			        	           boxHistoryDataTable = new sap.m.Table("boxHistoryDataTable",{
			        	        	   title:"Box History",
			      				   growing : true,
			      				   growingThreshold: 4,
			      				   width : "800px",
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
				 //	scroll.addContent(unitStatusDataTable),
				 	scroll.addContent(boxHistoryDataTable),

				 	],
				    justifyContent : sap.m.FlexJustifyContent.Start,
				    alignItems : sap.m.FlexAlignItems.Center
			});
			
			unitStatusDataTable.addColumn(new sap.m.Column({
		      header: new sap.m.Label({text: "Box Number"}).addStyleClass("sapMListTbl sapMLabel"),
		      hAlign : "Left",
		      popinDisplay : "Inline",
		      minScreenWidth : "XXSmall",
		      width : "100%",
		      //demandPopin : true
			 })); 
			
			unitStatusDataTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "Unit Number"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "100%",
			      //demandPopin : true
				 })); 

			
			unitStatusDataTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "Creation User"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "100%",
			      //demandPopin : true
				 })); 

			
			unitStatusDataTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "Creation Time"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "100%",
			      //demandPopin : true
				 })); 

			
			unitStatusDataTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "Close User"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "100%",
			      //demandPopin : true
				 })); 

			
			unitStatusDataTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "Close Time"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "100%",
			      //demandPopin : true
				 })); 

			
			unitStatusDataTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "ReOpen User"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "100%",
			      //demandPopin : true
				 })); 

			
			unitStatusDataTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "ReOpen Time"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "100%",
			      //demandPopin : true
				 })); 

			
			unitStatusDataTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "Add User"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "100%",
			      //demandPopin : true
				 })); 

			
			unitStatusDataTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "Add Time"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "100%",
			      //demandPopin : true
				 })); 

			
			unitStatusDataTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "Removal User"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "100%",
			      //demandPopin : true
				 })); 

			
			unitStatusDataTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "Removal Time"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "100%",
			      //demandPopin : true
				 })); 

			
			unitStatusDataTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "Status"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "100%",
			      //demandPopin : true
				 })); 

			
			
			
			unitStatusDataTableTemplate = new sap.m.ColumnListItem({
		    		type : "Navigation",
		    		unread : false,
		    		vAlign : "Middle",
		    		cells : [
		    		         new sap.m.Text({
		    		        	 text : "{BoxNumber/BoxNumber}",
		    		        	 wrapping : false
		    		         }),
		    		         new sap.m.Text({
		    		        	 text: "{UnitKey/UnitNumber}",
		    		        	 wrapping : false
		    		         }),
		    		         new sap.m.Text({
		    		        	 text: "{BoxNumber/CreationUser}",
		    		        	 wrapping : false
		    		         }), 
		    		         new sap.m.Text({
		    		        	 text: "{BoxNumber/CreationTime}",
		    		        	 wrapping : false
		    		         }), 
		    		         
		    		         new sap.m.Text({
		    		        	 text: "{BoxNumber/CloseUser}",
		    		        	 wrapping : false
		    		         }),
		    		         
		    		         new sap.m.Text({
		    		        	 text: "{BoxNumber/CloseTime}",
		    		        	 wrapping : false
		    		         }),

		    		         new sap.m.Text({
		    		        	 text: "{BoxNumber/ReOpenUser}",
		    		        	 wrapping : false
		    		         }),
		    		         new sap.m.Text({
		    		        	 text: "{BoxNumber/ReOpenTime}",
		    		        	 wrapping : false
		    		         }),
		    		         new sap.m.Text({
		    		        	 text: "{AddUser}",
		    		        	 wrapping : false
		    		         }),
		    		         new sap.m.Text({
		    		        	 text: "{AddTime}",
		    		        	 wrapping : false
		    		         }),
		    		         new sap.m.Text({
		    		        	 text: "{RemovalUser}",
		    		        	 wrapping : false
		    		         }),
		    		         new sap.m.Text({
		    		        	 text: "{RemovalTime}",
		    		        	 wrapping : false
		    		         }),
		    		         new sap.m.Text({
		    		        	 text: "{BoxNumber/Status}",
		    		        	 wrapping : false
		    		         }),
		    		         
		    		         ]
		    	});
			
			boxHistoryDataTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "Box Number"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "40%",
			      //demandPopin : true
				 })); 

			
			boxHistoryDataTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "Action User"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "50%",
			      //demandPopin : true
				 })); 

			
			boxHistoryDataTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "Action Taken"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "40%",
			      //demandPopin : true
				 })); 

			
			boxHistoryDataTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "Action Date"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "70%",
			      //demandPopin : true
				 })); 
			boxHistoryDataTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "BoxContent Tracking Number"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "80%",
			      //demandPopin : true
				 })); 
	
			boxHistoryDataTableTemplate = new sap.m.ColumnListItem({
	    		type : "Navigation",
	    		unread : false,
	    		vAlign : "Middle",
	    		cells : [
	    		         new sap.m.Text({
	    		        	 text : "{BoxNumber/BoxNumber}",
	    		        	 wrapping : false
	    		         }),
	    		         new sap.m.Text({
	    		        	 text: "{ActionUser}",
	    		        	 wrapping : false
	    		         }),
	    		         new sap.m.Text({
	    		        	 text: "{Action}",
	    		        	 wrapping : false
	    		         }), 
	    		         new sap.m.Text({
	    		        	 text: "{ActionDate}",
	    		        	 wrapping : false
	    		         }), 
	    		         new sap.m.Text({
	    		        	 text: "{BoxContentTrackingNumber}",
	    		        	 wrapping : false
	    		         }),
	    		         
	    		         ]
	    	});
			
			 function clickdOnGo() {
				 	boxInput = sap.ui.getCore().byId("boxTextInput").getSelectedItem().getText();
					if(boxInput!=null && boxInput!='' && boxInput == 'Box Search'){
						//btnSearchClicked = 'GetData';
						onChangeUnitNumber();
						onChangeHistory();
					}else if(boxInput!=null && boxInput!='' && boxInput == 'ReOpen'){
						btnClicked = 'ReOpen';
						btnStatus = 'ReOpen';
						if(validatingFields()){
							creatingNewBox();
						}/*else						    	    	
							alert("Please Enter the Box Number.");*/

					}else if(boxInput!=null && boxInput!='' && boxInput == 'Close'){
						btnClicked = 'Close';
						btnStatus = 'Close';
						
						if(validatingFields()){
							creatingNewBox();
						}/*else						    	    	
							alert("Please Enter the Box Number.");*/
					    	    	
					}else if(boxInput!=null && boxInput!='' && boxInput == 'New Box'){
						btnClicked = 'New Box';
						btnSearchClicked = '';
						btnStatus = 'Open';
						if(validatingFields()){
							creatingNewBox();
						}/*else						    	    	
							alert("Please Enter the Box Number.");*/

						
					}else if(boxInput!=null && boxInput!='' && boxInput == 'Add'){
						console.log("clicked on add");
						btnClicked = 'Add';
						if(validatingFields()){
							creatingNewBox();
						}/*else						    	    	
							alert("Please Enter the Box Number.");*/

					}else if(boxInput!=null && boxInput!='' && boxInput == 'Remove'){
						btnClicked = 'Remove';
						btnStatus = 'Remove';
						
						if(validatingFields()){
							creatingNewBox();
						}/*else						    	    	
							alert("Please Enter the Box Number.");*/

					}
				}

		
			 function onChangeUnitNumber() {
				
				 
				var oModel = new sap.ui.model.json.JSONModel();
				var unitStatusTable = sap.ui.getCore().byId("unitStatusDataTable");

				unitNumber = unitNumberTF.getValue();
				boxNumber = boxNumberTF.getValue();
				boxInput = sap.ui.getCore().byId("boxTextInput").getSelectedItem().getText();
				
				console.log("unitNumber: ",unitNumber,", boxNumber: ",boxNumber,", boxInput: ",boxInput);
				
				btnSearchClicked = '';
				if(boxInput!=null && boxInput!='' && boxInput == 'Box Search'){
					btnSearchClicked = 'GetData';
				}else if(boxInput!=null && boxInput!='' && boxInput == 'ReOpen'){
					btnSearchClicked = 'GetData';
				}else if(boxInput!=null && boxInput!='' && boxInput == 'Close'){
					btnSearchClicked = 'GetData';
				}else if(boxInput!=null && boxInput!='' && boxInput == 'New Box'){
					btnClicked = 'New Box';
					btnSearchClicked = '';
					btnStatus = 'Open';
				}else if(boxInput!=null && boxInput!='' && boxInput == 'Add'){
					btnSearchClicked = 'GetData';
				}else if(boxInput!=null && boxInput!='' && boxInput == 'Remove'){
					btnSearchClicked = 'GetData';
				}
					
				console.log("After:btnSearchClicked ",btnSearchClicked);
				
				var viewData = {};
				viewData.EntityName = "BoxContents";
				viewData.TimeZone    = [{ColumnName :"BOX_CreationTime"}];
			 	viewData.Zone        = ACTIVE_CONFIGURATION_OBJ.TimeZone;
			 	if(unitNumber!=null && unitNumber != '' && btnSearchClicked=="GetData"){
			 		 console.log("btnSearchClicked: ",btnSearchClicked,"boxNumber.getValue() :",boxNumber,"unitNumber ",unitNumber);
				    		viewData.Match      = {BoxNumber :{BoxNumber : boxNumber}};
			 	 }	
			 	viewData.OrderBy = [ {ColumnName : "BoxNumber.BoxNumber", Desc : true} ];
			 	viewData.Projection = {BoxNumber:{BoxNumber:true,CreationUser:true,CreationTime:true,CloseUser:true,CloseTime:true,ReOpenUser:true,ReOpenTime:true,Status:true},
							UnitKey:{UnitNumber:true},AddUser:true,AddTime:true,RemovalUser:true,RemovalTime:true};
			 	
			 	$.ajax({
					type : "POST",
					url : "/AtachiNGIMES/xsds/shopfloor/SelectByQuerySumService.xsjs",
					contentType : "application/json",
					data : JSON.stringify(viewData),dataType : "json",
					success : function(unitDatavalue) 
					{
						console.log("Entered into success==>","test response : ",unitDatavalue.length);
						if(unitDatavalue!=null && unitDatavalue.length > 0){
							
							console.log("Entered unitDatavalue ");
							var conModel = new sap.ui.model.json.JSONModel();
			                conModel.setData({rows : unitDatavalue});
			                unitStatusTable.setModel(conModel);
			                unitStatusTable.bindAggregation("items", { path: "/rows", template : unitStatusDataTableTemplate});
			                
						}else{
							console.log("In else");
							
						}
					},error : function(response) {
						console.log("Request Failed==>",response);
		         }
				
				});
			}

			 function onChangeHistory() {
				 
					var oModel = new sap.ui.model.json.JSONModel();
					//var unitStatusTable = sap.ui.getCore().byId("unitStatusDataTable");
					var boxHistoryTable = sap.ui.getCore().byId("boxHistoryDataTable");

					unitNumber = unitNumberTF.getValue();
					boxNumber = boxNumberTF.getValue();
					boxInput = sap.ui.getCore().byId("boxTextInput").getSelectedItem().getText();
					
					console.log("unitNumber: ",unitNumber,", boxNumber: ",boxNumber,", boxInput: ",boxInput);
					
					btnSearchClicked = '';
					if(boxInput!=null && boxInput!='' && boxInput == 'Box Search'){
						btnSearchClicked = 'GetData';
					}
						
					console.log("After:btnSearchClicked ",btnSearchClicked);
					
					var viewData = {};
					viewData.EntityName = "BoxHistory";
					if(unitNumber!=null && unitNumber!="" && btnSearchClicked!='' && btnSearchClicked =='GetData'){
	 		    		if(boxNumber!=null && boxNumber !='')
	 		    			viewData.Match      = {BoxNumber : {BoxNumber : boxNumber}};
	 		    	}
					
					viewData.OrderBy = [ {
	  		    		ColumnName : "BoxNumber.BoxNumber",
	  		    		Desc : true
	  		    	} ];
					
					viewData.Projection = {BoxNumber:{BoxNumber:true},ActionUser:true,Action:true,ActionDate:true,BoxContentTrackingNumber:true};
					
				 	$.ajax({
						type : "POST",
						url : "/AtachiNGIMES/xsds/shopfloor/SelectByQuerySumService.xsjs",
						contentType : "application/json",
						data : JSON.stringify(viewData),dataType : "json",
						success : function(unitDatavalue) 
						{
							console.log("Entered into success==>","test response : ",unitDatavalue.length);
							if(unitDatavalue!=null && unitDatavalue.length > 0){
								
								console.log("Entered unitDatavalue ");
								var conModel = new sap.ui.model.json.JSONModel();
				                conModel.setData({rows : unitDatavalue});
				                boxHistoryTable.setModel(conModel);
				                boxHistoryTable.bindAggregation("items", { path: "/rows", template : boxHistoryDataTableTemplate});
							}else{
								console.log("In else");
								
							}
						},error : function(response) {
							console.log("Request Failed==>",response);
			         }
					
					});
				}
			 
				function validatingFields(){
					console.log("In validatingFields start");
					console.log("unitNumberTF.getValue(): ",unitNumberTF.getValue(),"boxNumberTF.getValue(): ",boxNumberTF.getValue());
					
					if(unitNumberTF.getValue()!=null && unitNumberTF.getValue()!='' &&
			        		boxNumberTF.getValue()!=null && boxNumberTF.getValue()!='' && btnClicked != 'New Box'){
						return true;
		    			
		    	    }else if(unitNumberTF.getValue()!=null && unitNumberTF.getValue()!='' &&
			        		(boxNumberTF.getValue() !=null && boxNumberTF.getValue()!='') && btnClicked == 'New Box'){
		    	    	sap.m.MessageToast.show("Box Number Field Must Be Empty When Creating New Box. It Is An Auto Genrated Number.");
		    	    }else if(unitNumberTF.getValue()!=null && unitNumberTF.getValue()!='' &&
			        		(boxNumberTF.getValue()==null || boxNumberTF.getValue() =='') && btnClicked == 'New Box'){
						return true;
		    			
		    	    }else{	
		    	    	if((boxNumberTF.getValue() == null || boxNumberTF.getValue() == '') && btnClicked != 'New Box'){
		    	    		sap.m.MessageToast.show("Please Enter Any Box Number.");
		    	    	}else if(unitNumberTF.getValue() == null || unitNumberTF.getValue() == ''){
		    	    		sap.m.MessageToast.show("Please Enter Any Unit Number.");
		    	    	}
		    	    	
		    	    }
					console.log("In validatingFields end");
				}
		         function creatingNewBox()
		         {
		        	 console.log("In creatingNewBox() start");
		        	 console.log("btnClicked: ",btnClicked);
		        	 var unitNumber=unitNumberTF.getValue();
		        	  var viewData = {};
		        	  viewData.unitNumber = unitNumber;
		        	  if(boxNumberTF !=null && boxNumberTF !=''){
		        		  viewData.boxNumber = boxNumberTF.getValue();
		        	  }else{
		        		  viewData.boxNumber = boxNumberTF.getValue();
		        	  }
		        	  viewData.userId = sessionUserId.toString();
		        	  viewData.btnClicked = btnClicked;
		        	  viewData.btnStatusBtn = btnStatus;
		        	  
		        	  $.ajax({
		 					type : "POST",
		 					url : "/AtachiNGIMES/xsds/shopfloor/CreateBoxContent.xsjs",
		     				contentType : "application/json",
		     				data : JSON.stringify(viewData),dataType : "json",
		  					success : function(unitDatavalue) 
		  					{ 
		  						console.log("Insuccess :");
		  					    //unitNumberBtn.setEnabled(true);
		  						onChangeUnitNumber();
		  						onChangeHistory();
		  						alert(unitDatavalue);
		  					}
		        	  	});

		            	  console.log("In creatingNewBox() end");
		             }

				return vbox;
		}



	}
});


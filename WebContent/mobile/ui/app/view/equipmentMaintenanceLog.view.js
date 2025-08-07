sap.ui.jsview("app.view.equipmentMaintenanceLog", {

		getControllerName: function() {
			return "app.view.equipmentMaintenanceLog";
		},
		
		createContent : function(oController) {
			
			 var dcsEquipmentNameLabel = null;
			 var dcsEquipmentNameCombo = null;
			 var maintenanceStartTimeFlage = true;
			 var maintenanceEndTimeFlage = true;
			 var ServerResponse = null;
			 var serverResponse = null;
			 //var dcsName = null;
			 var dcsNameCombo = null;
			 var eqpCheckedFlag = true;
			 
			 var serialNumberValue = 0;
			 var eDcsDataTable = null;
			 var dcsDataModel = null;
			 var equipmentCheckedBy	= "";
	    var equipmentMaintenanceLogPage = new sap.m.Page({
	     
	      title:"Equipment Maintenance Log ["+SHOPFLOOR_OPERATION_NAME+"]" + "[" +ACTIVE_CONFIGURATION_OBJ.ConfigurationName+"]",
	      showNavButton: true,
	      footer: oFooter,
	      navButtonTap: function()
	      {
	        app.to("screenSelection");
	      },
	      content: getControls()
	        }).addStyleClass("BackgroundStyle");
	      

	  return equipmentMaintenanceLogPage;
	
	  
	  function getControls() {
		    var vbox = new sap.m.FlexBox("showEquipmentTable",{
		            items: [

		        		    equipmentlogNumberLabel = new sap.m.Text({text:"Create EquipmentLogId:"}).addStyleClass("label1"),
		        		        
		        		    		        		      
		        		    equipmentlogNumber = new sap.m.Button({text: 'EquipmentLogId', 
		                        type: sap.m.ButtonType.Accept,
		                        press : createEquipmentLogId
	                         }).addStyleClass("buttonStyle"),
	                         oSearch = new sap.m.SearchField({width:'250px',placeholder:"Enter Lot Number",
	     						liveChange:function(){
	     							//clearallFields();
	     						  //  onSearch(lotSplitTF.getValue());
	     						}				
	     						}), 
	                         
	                      
		                    
		        		   selectionLabel = new sap.m.Text({text:"Select Equipment Activity:"}).addStyleClass("label1"),
		        		    selectionNameCombo = new sap.m.Select({width:'250px',change:function(){
		        		    	 var activity = selectionNameCombo.getSelectedItem().getText();  
		        		    	 console.log("activity",activity);
		        		    	 if(activity == "DCS"){
		        		    		 dcs();
		        		    	 }else if(activity =="CheckList")
		        		    		 {
		        		    		 checkList();
		        		    		 }else{
		        		    			 equipment();
		        		    		 }
		        		      }}),
		        			 selectionNameCombo.addItem( new sap.ui.core.ListItem({text: "Equipment Maintenance",
		        			      key: "Equipment Maintenance"})),
		        			 selectionNameCombo.addItem( new sap.ui.core.ListItem({text: "DCS",
		        		         key: "DCS"})),
		        			 selectionNameCombo.addItem( new sap.ui.core.ListItem({text: "CheckList",
		        		      key: "CheckList"})),
		        			 
		        		 
		        		      equipmentNameLabel = new sap.m.Text({text:"Equipment Name:"}).addStyleClass("label1"),
		        		      equipmentNameCombo = new sap.m.Select({width:'250px',change:function(){
		        		    	  
		        		    	  
		        		    	  var activity = selectionNameCombo.getSelectedItem().getText();  
		        		    	  if(activity == "DCS"){
		        		    		  getdcs();
			        		    		 
			        		    	 }else if(activity =="CheckList")
			        		    		 {
			        		    		 getCheckListData();
			        		    		 }else{
			        		    			 equipment();
			        		    			 getStatus(); 
			        		    		 }
		        		      }}),
		        		      
		        		      // --------------------- DCS START--------------------------------------//
		        		        dcsNameLabel = new sap.m.Text({ text: "Dcs Name:"}),
		        			    
		        			    dcsNameCombo =new sap.m.Select({width:'250px',change:function(){
		        			    	initializeGrid();
			        		      }}),
			        		      dcsNameLabel.setVisible(false),
			        		      dcsNameCombo.setVisible(false),
			        		      addDCSButton = new sap.m.Button({text: "Add",press: addDCS,type: sap.m.ButtonType.Emphasized}).addStyleClass("buttonStyle"),
			        		      removeDCSButton = new sap.m.Button({text: "Remove",press: removeDCSItem,type: sap.m.ButtonType.Accept}).addStyleClass("buttonStyle"),
			        		      saveDCSButton = new sap.m.Button({text: "Save",press: saveDCSData,type: sap.m.ButtonType.Emphasized}).addStyleClass("buttonStyle"),
			        		   
			        		      addDCSButton.setVisible(false),
			        		      removeDCSButton.setVisible(false),
			        		      saveDCSButton.setVisible(false),
			        		   // -------------------- DCS END -------------------------------------------//
			        		      
			        		      // ----------------- CheckList Start----------------------------------//
			        		      
			        		      checkListLabel =new sap.m.Text({ text: "CheckList Name:"}), 
			        		      checkListCombo = new sap.m.Select({width:'250px',change:function(){
			        		      checklistItemChange();
			        		      }}),
			        		      checkListLabel.setVisible(false),
			      		    	  checkListCombo.setVisible(false),
			      		    	  
			      		    	saveChecklist = new sap.m.Button("saveList",{text:"Save", press: saveList,
			      		    		type: sap.m.ButtonType.Emphasized
			      		    	}).addStyleClass("buttonStyle"),
			        		    // ----------------- CheckList Start----------------------------------// 
			        		      
		        		      reasonCodeLabel = new sap.m.Text({text:"Reason Code:"}).addStyleClass("label1"),
		        		      reasonCodeCombo = new sap.m.Select({width:'250px',change:function(){
		        		    	  
		        		    	  getStatus(); 
		        		      }}),
		                    
		        		      statusLabel = new sap.m.Text({text:"Status:"}).addStyleClass("label1"),
		        		      statusDropdownBox = new sap.m.Select({width:'250px'}),
		        		      
		        		      statusDropdownBox.addItem( new sap.ui.core.ListItem({text: "UP",
			        		         key: "UP"})),
			        		  statusDropdownBox.addItem( new sap.ui.core.ListItem({text: "Down",
			        		      key: "Down"})),
		        		   
		                 
		        		      maintenanceStartTimeLabel = new sap.m.Text({text:"Start Time"}).addStyleClass("label1"),
		        		      maintenanceStartTimeTF = new sap.m.DateTimeInput({type : sap.m.DateTimeInputType.DateTime}),
		                    
		        		      maintenanceEndTimeLabel = new sap.m.Text({text:"End Time:"}).addStyleClass("label1"),
		        		      maintenanceEndTimeTF = new sap.m.DateTimeInput({type : sap.m.DateTimeInputType.DateTime}),
		        		      
		        		      calibrationLable = new sap.m.Text({text:"Calibration:"}).addStyleClass("label1"),
		        		      calibrationCB = new sap.m.CheckBox({/*select: CheckboxClick*/}),
		        		      
		        		      commentLabel = new sap.m.Text({text:"Comment:"}).addStyleClass("label1"),
		        		      commentArea = new sap.m.TextArea({}),
		        		      
		        		      ManagerLable = new sap.m.Text({text: "Checked By Manager :"}).addStyleClass("label1"),
		        			  managerCB = new sap.m.CheckBox({select: CheckboxClick}),
		        			  ManagerLable.setVisible(false),
		        			  managerCB.setVisible(false),
		        			    
		                    createEquipmentLogButton = new sap.m.Button({text: 'Create Eqp Log', 
		                        type: sap.m.ButtonType.Accept,
		                        press: createEquipmentLog
		                        
		                      }).addStyleClass("buttonStyle"),
		                      panel =   new sap.m.Panel({
		                             
		                             content: [
		                      equipmentLogTable = new sap.m.Table("equipmentLogTable",{
		      				    growing : true,
		      				    growingThreshold: 3,
		      				    width: "1200px",
		      				    inset : false,
		      				    mode: "SingleSelectLeft",
		      				    showUnread : true,
		      				    growingScrollToLoad : false
		      				    
		      				    }) ,
		                      dcDataTable = new sap.m.Table("dcTable",{
		                    	    growing : true,
		                    	    growingThreshold: 3,
		                    	    width: "600px",
		                    	    inset : false,
		                    	    mode: "SingleSelectLeft",
		                    	    showUnread : true,
		                    	    growingScrollToLoad : false
		                    	    
		                    	    }),
		                    	    dcDataTable.setVisible(false),
		                    ],
	                        width: screen.width+"px",
	                       
	                        }),
	                        scroll = new sap.m.ScrollContainer({
					 				  
	                       	 width : screen.width+"px",
	                            horizontal : true,
	                            vertical : true,
	                            		                            	 
					 					  
					 					}),
					 					scroll.addContent(equipmentLogTable),
		                                    
		            ],
		            direction:"Column",
		            justifyContent: sap.m.FlexJustifyContent.Start,
		            alignItems: sap.m.FlexAlignItems.Center
		    });
		    dcsDialog = new sap.m.Dialog("dcsDialogBox", {
				title: "Insert DCS Items",
				content: [dcsBox = new sap.m.VBox("dcsBox",{
					 justifyContent: sap.m.FlexJustifyContent.Start,
					 alignItems: sap.m.FlexAlignItems.Center

				})

				], beginButton: new sap.m.Button({text: "Close", press: function() {
					dcsDialog.close();
				}})});
		    function dcs(){
		    	var showTab = sap.ui.getCore().byId("showEquipmentTable");
		    	showTab.removeAllItems();
		    	showTab.addItem(selectionLabel);
		    	showTab.addItem(selectionNameCombo);
		    	showTab.addItem(equipmentNameLabel);
		    	showTab.addItem(equipmentNameCombo);
		    	showTab.addItem(dcsNameLabel); 
			   	showTab.addItem(dcsNameCombo);
			    dcsNameLabel.setVisible(true);
  		        dcsNameCombo.setVisible(true);
  		        getdcs();
  		  	   showTab.addItem(addDCSButton);
  		  	   addDCSButton.setVisible(true);
  		  	   showTab.addItem(removeDCSButton);
  		     	removeDCSButton.setVisible(true);
  		  	   
  		  	  showTab.addItem(dcDataTable);
  		      dcDataTable.setVisible(true);
		    }
		    function checkList(){
		    	var showTab = sap.ui.getCore().byId("showEquipmentTable");
		    	showTab.removeAllItems();
		    	showTab.addItem(selectionLabel);
		    	showTab.addItem(selectionNameCombo);
		    	showTab.addItem(equipmentNameLabel);
		    	showTab.addItem(equipmentNameCombo);
		    	showTab.addItem(checkListLabel);
		    	showTab.addItem(checkListCombo);
		    	checkListLabel.setVisible(true);
		    	checkListCombo.setVisible(true);
  		  	   
  		  	 
		    }
		    function equipment(){
		    	var showTab = sap.ui.getCore().byId("showEquipmentTable");
		    	showTab.removeAllItems();
		    	showTab.addItem(equipmentlogNumberLabel);
		    	showTab.addItem(equipmentlogNumber);
		    	showTab.addItem(oSearch);
		    	showTab.addItem(selectionLabel);
		    	showTab.addItem(selectionNameCombo);
		    	showTab.addItem(equipmentNameLabel);
		    	showTab.addItem(equipmentNameCombo);
		    	showTab.addItem(reasonCodeLabel);
		    	showTab.addItem(reasonCodeCombo);
		    	showTab.addItem(statusLabel);
		    	showTab.addItem(statusDropdownBox);
		    	showTab.addItem(maintenanceStartTimeLabel);
		    	showTab.addItem(maintenanceStartTimeTF);
		    	showTab.addItem(maintenanceEndTimeLabel);
		    	showTab.addItem(maintenanceEndTimeTF);
		    	showTab.addItem(calibrationLable);   	
		    	showTab.addItem(calibrationCB);
		    	showTab.addItem(commentLabel);
		    	showTab.addItem(commentArea);
		    	showTab.addItem(ManagerLable);
		    	showTab.addItem(managerCB);
		    	showTab.addItem(createEquipmentLogButton);
		    	showTab.addItem(equipmentLogTable);
		    	
		    	
		    	
		    	
		    	
		    	
		    }
		    
		    eqipmentLogModel = new sap.ui.model.json.JSONModel();
			eqipmentLogHeader = new sap.m.Text().addStyleClass("label1");
			eqipmentLogDialog = new sap.m.Dialog("eqipmentLogDialogBox", {
				title: "Insert EqipmentLog Items",
				content: [eqipmentLogBox = new sap.m.VBox("eqipmentLogBox",{
					 justifyContent: sap.m.FlexJustifyContent.Start,
					 alignItems: sap.m.FlexAlignItems.Center
			
				})
			
				], beginButton: new sap.m.Button({text: "Close", press: function() {
					eqipmentLogDialog.close();
				}})});
			sap.ui.controller("app.view.Lot_LossGainDetails", {
			
			 
			});
			
			 function CheckboxClick(event) 
		      {
				  var value = event.getSource().getSelected();
				 if (value==true) {
		    	  
		    	   if(eqpCheckedFlag){
		    		   equipmentCheckedBy = "Manager";
		    	   }else 
		    		   equipmentCheckedBy = "InCharge";
		    	   
		    	   managerCB.setText("Checked");
		       } else {
		    	   equipmentCheckedBy = "" ;
		    	   managerCB.setText("UnChecked");
		        }
				 }
		      
			var viewData = {};
			viewData.EntityName = "ConfigurationValues";
			viewData.Condition = [{ColumnName : "EntityName",Value :sessionUserId }];
			
			viewData.Projection = {AttributeValues:true};
			
			 reasonCodeModel = new sap.ui.model.json.JSONModel();
	    $
			 .ajax({
				type : "POST",
				url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
	
				contentType : "application/json",
				data : JSON.stringify(viewData),
				dataType : "json",
	
				success : function(data) {
					
					var UserCertificatesStr=null;
					console.log("results---",data);
					
					for (var index = 1; index < data.length; index++) {
						   UserCertificatesStr = data[index].AttributeValues.split(";")
						   
						   console.log("UserCertificatesStr---",UserCertificatesStr[index]);
						   for(var index1=0;index1<UserCertificatesStr.length;index1++)
                           {        console.log("index1---",UserCertificatesStr[index1]);                                         
							   if(UserCertificatesStr[index1] == "Manager_Certificate") {
								     eqpCheckedFlag = true;
									 ManagerLable.setVisible(true);
								     managerCB.setVisible(true);
								    }
							   else if(UserCertificatesStr[index1] == "InCharge_Certificate"){
								    ManagerLable.setText("Checked By InCharge");
								    eqpCheckedFlag = false;
								    ManagerLable.setVisible(true);
								    managerCB.setVisible(true);
							   }
                           }
                       }
					
					
					 
					
				},
				error : function(response) {
					console.log(
							"Request Failed==>",
							response);
					if (response.responseText
							.indexOf('<html>') == -1)
						ServerResponse
								.setText(JSON
										.stringify(response.responseText));
					else
						ServerResponse
								.setText("Invalid Service Name");
				},
	
			});
	    
			 function createEquipmentLogId(){
				  
				  var viewData = {};
					viewData.EntityName = "EquipmentMaintenanceLog";
					console.log("data---");
			
					$
							.ajax({
								type : "POST",
								url : "/AtachiNGIMES/xsds/shopfloor/CreateEquipmentLogId.xsjs",
								
								contentType : "application/json",
								data : JSON
										.stringify(viewData),
								dataType : "json",
			
								success : function(data) {
									console.log("data---",data);
									sap.m.MessageToast.show("Equipment LogId Created Successfully.");
									 getEquipmentnameID();
								},
								error : function(response) {
									console
											.log(
													"Request Failed==>",
													response);
									if (response.responseText
											.indexOf('<html>') == -1)
										ServerResponse
												.setText(JSON
														.stringify(response.responseText));
									else
										ServerResponse
												.setText("Invalid Service Name");
								},
			
							});
			  
			  }
			  
			  function getEquipmentnameID(){
				 
				  var viewData = {};
					viewData.EntityName = "EquipmentMaintenanceLog";
			       // viewData.Condition = [{ColumnName : "EquipmentObj",Value : ""}];
					
					viewData.Projection = {EquipmentLogId:true};
					console.log("data---");
			
					$
							.ajax({
								type : "POST",
								url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
								
								contentType : "application/json",
								data : JSON
										.stringify(viewData),
								dataType : "json",
			
								success : function(data) {
									var result = data.length;
									
									console.log("data---",data);
									console.log("result---",result);
									oSearch.setValue(data[result-1].EquipmentLogId);
									oSearch.setEnabled(false);	
									// getEquipmentname();
									// getReasoncode();
									// setStatus();
									 
								},
								error : function(response) {
									console
											.log(
													"Request Failed==>",
													response);
									if (response.responseText
											.indexOf('<html>') == -1)
										ServerResponse
												.setText(JSON
														.stringify(response.responseText));
									else
										ServerResponse
												.setText("Invalid Service Name");
								},
			
							});
				  
			  }
			  
			  function getStatus() {
				 
			      var equipmentNameValue =equipmentNameCombo.getSelectedItem().getText();
			      var reasoncodeValue = reasonCodeCombo.getSelectedItem().getText();
			      var equipmentId = oSearch.getValue();
			      console.log("11111111",equipmentNameValue,reasoncodeValue);
			      var viewData = {};
					viewData.EntityName = "EquipmentMaintenanceLog";
					viewData.Condition =  [{ColumnName :"EquipmentObj",Value : equipmentNameValue},{ColumnName :"ReasonCodeObj",Value : reasoncodeValue},{ColumnName :"EquipmentLogId",Value : equipmentId}];
					viewData.Projection = {Status:true};
				//	equipmentnameTableModel = new sap.ui.model.json.JSONModel();
			  $
					 .ajax({
						type : "POST",
						url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
			
						contentType : "application/json",
						data : JSON.stringify(viewData),
						dataType : "json",
			
						success : function(data) {
							
							 var result = data;
							 console.log("result",result);
						        if(result != ""){
						       var statusIndex = data[0].Status;
						       console.log("statusIndex",statusIndex);
						         if(statusIndex == "UP")
						            {
						            statusDropdownBox.removeAllItems();
						            statusDropdownBox.addItem( new sap.ui.core.ListItem({text: "Down",
						              key: "Down"}));
						           
						            }else
						              {
						             statusDropdownBox.removeAllItems();
						             statusDropdownBox.addItem( new sap.ui.core.ListItem({text: "UP",
						                key: "UP"}));
						             }
						       
						      }else
						        {
						        console.log("ssss");
						        statusDropdownBox.removeAllItems();
						        statusDropdownBox.addItem( new sap.ui.core.ListItem({text: "UP",
						             key: "UP"}));
						        statusDropdownBox.addItem( new sap.ui.core.ListItem({text: "Down",
						          key: "Down"}));
						        }	
						},
						error : function(response) {
							console.log(
									"Request Failed==>",
									response);
							if (response.responseText
									.indexOf('<html>') == -1)
								ServerResponse
										.setText(JSON
												.stringify(response.responseText));
							else
								ServerResponse
										.setText("Invalid Service Name");
						},
			
					});
			      
			    }
			 function  verifyInputField(){
				   
				 
				  var equipmentId = oSearch.getValue();
				   if(equipmentId != ""){
					   
				   if(maintenanceStartTimeTF.getValue() != "" && maintenanceEndTimeTF.getValue() != ""){
					var currentdate = new Date();
					var monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
					                  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
					                ];
					console.log("currentdate-",currentdate);
					var selecteddate = maintenanceStartTimeTF.getValue().substring(0,7);
					console.log("selecteddate-",selecteddate);
					var selecteddate1 = maintenanceEndTimeTF.getValue().substring(0,7);
					console.log("selecteddate1-",selecteddate1);
					
					var date1 = new Date(selecteddate);
					var date2 = new Date(selecteddate1);
					var diffDays = date2.getDate() - date1.getDate(); 
					
				
					
					if(date2 < date1 || date2 == date1)
						{
						sap.m.MessageToast.show("Invalid Maintenance Start Date");
							return false;
						}
				
				return true;
			   }else 
				   return true;
			   
			 }else{
				 sap.m.MessageToast.show("Create Equipment Log Id");
				   return false;
			   }}
			
			  
			  function createEquipmentLog() {
			    	
			    
			    	if(verifyInputField() ){ 
			    	var equipmentId = 	oSearch.getValue();
			    	var eMLName = equipmentNameCombo.getSelectedItem().getText();
			    	var reasonCodeName = reasonCodeCombo.getSelectedItem().getText();
			    	
		
			    	var startdate = maintenanceStartTimeTF.getValue().substring(0,7);
					console.log("startdate-",startdate);
					var enddate = maintenanceEndTimeTF.getValue().substring(0,7);
					console.log("enddate-",enddate);
					
					var date1 = new Date(startdate);
					var date2 = new Date(enddate);
					var diffDays = date2.getDate() - date1.getDate(); 
					
			       
			    	  var startDateTime = maintenanceStartTimeTF.getValue().substring(8,12);
			    	  var endDateTime = maintenanceEndTimeTF.getValue().substring(8,12);
			    	  console.log("startDateTime---",startDateTime);
			    	  console.log("endDateTime---",endDateTime);
			    	  
			    	   var startTimeArray = startDateTime.split(":");
			    	   var startInputHrs = parseInt(startTimeArray[0]);
			    	   var startInputMins = parseInt(startTimeArray[1]);
			
			    	   var endTimeArray = endDateTime.split(":");
			    	   var endInputHrs = parseInt(endTimeArray[0]) + diffDays * 24;
			    	   var endInputMins = parseInt(endTimeArray[1]);
			
			    	   var startMin = startInputHrs*60 + startInputMins;
			    	   var endMin = endInputHrs*60 + endInputMins;
			    	  
			    	   var result;
			
			    	   if (endMin < startMin) {
			    	       var minutesPerDay = 24*60; 
			    	       result = minutesPerDay - startMin;  // Minutes till midnight
			    	       result += endMin; // Minutes in the next day
			    	       console.log("result---",result); 
			    	   } else {
			    	      result = endMin - startMin;
			    	      console.log("result1---",result); 
			    	   }
			    	   
			    	   var minutesElapsed = result % 60;
			    	   var hoursElapsed = (result - minutesElapsed) / 60;
			    	   var difference = hoursElapsed +"H" + ":" + (minutesElapsed < 10 ? '0'+minutesElapsed : minutesElapsed) + "MIN" ;
			    			    	 
			    	 console.log("difference---",difference);
			    	var createJSONData = {};
					var data = {};
				
						  console.log("if part.");
						// data.EquipmentLogId = equipmentID
						 data.EquipmentObj = eMLName;
				         data.ReasonCodeObj = reasonCodeName;
				         data.Status = statusDropdownBox.getSelectedItem().getText();
				         data.MaintenanceStartTime = maintenanceStartTimeTF.getValue();
				         data.MaintenanceEndTime = maintenanceEndTimeTF.getValue();
				         data.Duration = difference.toString();
				         if(calibrationCB.getSelected())
							{
				        	 data.Calibrated = "True";
								
							}else
							{
								data.Calibrated = "False";
								
							}
				         
				         data.Comments =   commentArea.getValue();
				         data.EquipmentCheckedBy = equipmentCheckedBy;
				         data.ApplicationUserObj = sessionUserId;
				         console.log("data",data);
						createJSONData.EntityName = "EquipmentMaintenanceLog";
						createJSONData.SessionUser = sessionUserId;
						createJSONData.JSONEntityData = data;
						createJSONData.KeyData = {
								EquipmentLogId : equipmentId
								
							
						};
							
						$.ajax({
							type : "POST",
							url : "/AtachiNGIMES/xsds/shopfloor/CreateEquipmentMaintenanceLog.xsjs",
							contentType : "application/json",
							data : JSON
									.stringify(createJSONData),
							dataType : "json",
			
							success : function(response) {
								console.log("Result==>",
										response);
								oSearch.setEnabled(true);
								sap.m.MessageToast.show("Equipment Maintenance Log Created.");
								 getEquipmentnameTable();
							},
							error : function(response) {
								console.log(
										"Request Failed==>",
										response);
								if (response.responseText
										.indexOf('<html>') == -1)
									ServerResponse
											.setText(JSON
													.stringify(response.responseText));
								else
									ServerResponse
											.setText("Invalid Service Name");
							},
			
						});
			
					  
			    }
			    }
			      
			
		    equipmentLogTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "EquipmentLogId"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "50%",
			      //demandPopin : true
			      })); 
		    equipmentLogTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "EquipmentObj"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "50%",
			      //demandPopin : true
			      })); 
		    equipmentLogTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "ReasonCodeObj"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "50%",
			      //demandPopin : true
			      }));
			 equipmentLogTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "Status"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "40%",
			      //demandPopin : true
			      })); 
			 
			 equipmentLogTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "Calibrated"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "40%",
			      //demandPopin : true
			      })); 
			 
			 equipmentLogTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "MaintenanceStartTime"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "70%",
			      //demandPopin : true
			      })); 	
			 equipmentLogTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "MaintenanceEndTime"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "70%",
			      //demandPopin : true
			      })); 
			 
			 equipmentLogTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "Duration"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "40%",
			      //demandPopin : true
			      })); 
			 equipmentLogTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "Comments"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "40%",
			      //demandPopin : true
			      })); 
			      equipmentLogTable.addColumn(new sap.m.Column({
				      header: new sap.m.Label({text: "EquipmentCheckedBy"}).addStyleClass("sapMListTbl sapMLabel"),
				      hAlign : "Left",
				      popinDisplay : "Inline",
				      minScreenWidth : "XXSmall",
				      width : "60%",
				      //demandPopin : true
				      }));
			 equipmentLogTable.addColumn(new sap.m.Column({
			      header: new sap.m.Label({text: "ApplicationUserObj"}).addStyleClass("sapMListTbl sapMLabel"),
			      hAlign : "Left",
			      popinDisplay : "Inline",
			      minScreenWidth : "XXSmall",
			      width : "60%",
			      //demandPopin : true
			      })); 
			 
			 equipmentLogTemplate = new sap.m.ColumnListItem({
					type : "Navigation",
					unread : false,
					vAlign : "Middle",
					cells : [
					         new sap.m.Text({
					        	 text : "{EquipmentLogId}",
					        	 wrapping : false
					         }),
					         new sap.m.Text({
					        	 text: "{EquipmentObj}",
					        	 wrapping : false
					         }),
					         new sap.m.Text({
					        	 text: "{ReasonCodeObj}",
					        	 wrapping : false
					         }), 
					         new sap.m.Text({
					        	 text: "{Status}",
					        	 wrapping : false
					         }),
					         
					         new sap.m.Text({
					        	 text: "{Calibrated}",
					        	 wrapping : false
					         }),
					         new sap.m.Text({
					        	 text: "{MaintenanceStartTime}",
					        	 wrapping : false
					         }),
					         new sap.m.Text({
					        	 text: "{MaintenanceEndTime}",
					        	 wrapping : false
					         }),
					         new sap.m.Text({
					        	 text: "{Duration}",
					        	 wrapping : false
					         }),
					         new sap.m.Text({
					        	 text: "{Comments}",
					        	 wrapping : false
					         }), new sap.m.Text({
					        	 text: "{EquipmentCheckedBy}",
					        	 wrapping : false
					         }),
					         new sap.m.Text({
					        	 text: "{ApplicationUserObj}",
					        	 wrapping : false
					         })
					         ]
				});
			 
			    getEquipmentname();
			    function getEquipmentname(){ 
			    	
			    	var viewData = {};
					viewData.EntityName = "Equipment";
					viewData.Condition = {};
					
					viewData.Projection = {EquipmentName:true};
					
					equipmentNameModel = new sap.ui.model.json.JSONModel();
			    $
					 .ajax({
						type : "POST",
						url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
		
						contentType : "application/json",
						data : JSON.stringify(viewData),
						dataType : "json",
		
						success : function(data) {
							
							equipmentNameCombo.removeAllItems();
							 equipmentNameModel.setData({
				                    equipmentNameValues : data
				                  });
							 var result = data;
								
								  for(var indexEQP = 0; indexEQP < result.length; indexEQP++)
									  equipmentNameCombo.addItem(new sap.ui.core.ListItem(
											{
												text : result[indexEQP].EquipmentName
											}));
				                     
							  sap.ui.getCore().setModel(equipmentNameModel,"equipmentName");
			               
			              	try
							{
			              	  equipmentNameCombo.fireChange(); 
			              	
			                  getdcs();
			              	
							}catch(exception)
							{
								console.log("Ignore this Message="+exception.message);
							}
					},
						error : function(response) {
							console.log(
									"Request Failed==>",
									response);
							if (response.responseText
									.indexOf('<html>') == -1)
								ServerResponse
										.setText(JSON
												.stringify(response.responseText));
							else
								ServerResponse
										.setText("Invalid Service Name");
						},
		
					});
			    }
			    
			    
			    getReasoncode();
			   
			    function getReasoncode(){ 
			    	
			    	var viewData = {};
					viewData.EntityName = "ReasonCodes";
					viewData.Condition = [{ColumnName : "Category",Value : "EQUIPMENT MAINTENANCE"}];
					
					viewData.Projection = {ReasonCodesName:true};
					
					 reasonCodeModel = new sap.ui.model.json.JSONModel();
			    $
					 .ajax({
						type : "POST",
						url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
			
						contentType : "application/json",
						data : JSON.stringify(viewData),
						dataType : "json",
			
						success : function(data) {
							var result = data;
							 reasonCodeCombo.removeAllItems();
							  for(var indexEQP = 0; indexEQP < result.length; indexEQP++)
								  reasonCodeCombo.addItem(new sap.ui.core.ListItem(
										{
											text : result[indexEQP].ReasonCodesName
										}));
							  
							  
							 /*  reasonCodeModel.setData({
					                reasoncodeNameValues : data
					              });
					                             
					              console.log('reasoncodeModel---'+ reasonCodeModel);
					              sap.ui.getCore().setModel(reasonCodeModel,"reasonCodeName");
					              reasonCodeCombo.bindItems("reasonCodeName>/reasoncodeNameValues",reasonCodeTemplate);*/
					          	try
								{
					          		 reasonCodeCombo.fireChange();  
								}catch(exception)
								{
									console.log("Ignore this Message="+exception.message);
								}
						},
						error : function(response) {
							console.log(
									"Request Failed==>",
									response);
							if (response.responseText
									.indexOf('<html>') == -1)
								ServerResponse
										.setText(JSON
												.stringify(response.responseText));
							else
								ServerResponse
										.setText("Invalid Service Name");
						},
			
					});
			    }
			    getEquipmentnameTable();
			    // this function is use to get equipment data and bind into equipment table.
			    function getEquipmentnameTable(){      
			    	console.log("inside Table");
			    	var viewData = {};
					viewData.EntityName = "EquipmentMaintenanceLog";
					viewData.Condition = {};
					viewData.OrderBy = [ {ColumnName : "EquipmentLogId",Asce:true}];
					viewData.Projection = {EquipmentLogId:true,EquipmentObj:true,ReasonCodeObj:true,Status:true,MaintenanceStartTime:true,MaintenanceEndTime:true,Duration:true,Calibrated:true,Comments:true,EquipmentCheckedBy:true,ApplicationUserObj:true};
					
					equipmentnameTableModel = new sap.ui.model.json.JSONModel();
			    $
					 .ajax({
						type : "POST",
						url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
			
						contentType : "application/json",
						data : JSON.stringify(viewData),
						dataType : "json",
			
						success : function(data) {
							
							console.log("Tabledata--",data);
							equipmentnameTableModel.setData({equipmentNameTableValues: data});
				             equipmentLogTable.setModel(equipmentnameTableModel);
				             equipmentLogTable.bindAggregation(
										"items",
										{
											path : "/equipmentNameTableValues",
											template : equipmentLogTemplate
										}); 
				           
								
									
			                  
						},
						error : function(response) {
							console.log(
									"Request Failed==>",
									response);
							if (response.responseText
									.indexOf('<html>') == -1)
								ServerResponse
										.setText(JSON
												.stringify(response.responseText));
							else
								ServerResponse
										.setText("Invalid Service Name");
						},
			
					});
			      }
			    
			    // ---------------------- DCS -------------------------------------------------//
			    function getdcs(){ 
			    	var equipmentName = equipmentNameCombo.getSelectedItem().getText(); 
			    	dcsNameCombo.removeAllItems();
			    	 if(equipmentName != null){
			    	var viewData = {};
					viewData.EntityName = "ConfigurationValues";
					viewData.Condition = [
							
							{
								ColumnName : "EntityName",
								Value : equipmentName
							},
							{
								ColumnName : "ConfigurationAttribute.EntityType",
								Value : "Equipment"
							},
							{
								ColumnName : "ConfigurationAttribute.AttributeName",
								Value : "DataCollectionSet"
							} ];
					viewData.Projection = {
						AttributeValues : true
						
					};
		
			    $
					 .ajax({
							type : "POST",
							url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
		
							contentType : "application/json",
							data : JSON
									.stringify(viewData),
							dataType : "json",
		
							success : function(
									datavalue) {
		
								var results = datavalue;
		
								if (results != null
										&& results.length > 0) {
									dcsNameCombo.removeAllItems();
									console
											.log(
													"DataCollectionSet",
													datavalue);
									for (var index = 0; index < results.length; index++) {
									
									var configDCSString = results[index].AttributeValues;
											var configDCSStringArray = configDCSString
													.split(";");
											console
													.log(
															"configDCSStringArray..",
															configDCSStringArray);
											for (var indexDCS = 0; indexDCS < (configDCSStringArray.length - 1); indexDCS++) {
												
												if (configDCSStringArray[indexDCS] != "")
													dcsNameCombo
															.addItem(new sap.ui.core.ListItem(
																	{
																		text : configDCSStringArray[indexDCS]
																	}));
												
											}
											try
											{
												dcsNameCombo.fireChange();	
											}catch(exception)
											{
												console.log("Ignore this Message="+exception.message);
											}
									}
								}
		
							},
							error : function(
									response) {
								console
										.log(
												"Request Failed==>",
												response);
								if (response.responseText
										.indexOf('<html>') == -1)
									ServerResponse
											.setText(JSON
													.stringify(response.responseText));
								else
									ServerResponse
											.setText("Invalid Service Name");
							}
		
						});
			    }
			    
			    }
			    function initializeGrid() {
			    	
			    	    var  dcsModel = new sap.ui.model.json.JSONModel();
			    		var dcsName = dcsNameCombo.getSelectedItem().getText();
			    		var viewData = {};
			    		viewData.EntityName = "DataCollectionSetAttribute";
			    		viewData.Condition = [{ColumnName : "DcsName",Value :dcsName}];
			    		viewData.Projection = {AttributeName:true,AttributeType:true,Length:true,Precision:true,LowerLimit:true,
			    				UpperLimit:true,DefaultValue:true };
			    		$
			    		.ajax({
			    			type : "POST",
			    			url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

			    			contentType : "application/json",
			    			data : JSON.stringify(viewData),
			    			dataType : "json",

			    			success : function(data) {
			    				
			    				/*dcDataTable.unbindItems();
			    				dcDataTable.removeAllItems();
			    				dcDataTable.removeAllColumns();*/ 
			    				var dcsCols = data;
			    				if (data != null
			    						&& data.length > 0) {

			    					var firstColumn = [{
			    						"AttributeName": "SerialNumber",
			    						"ModifiedAttributeName": "SerialNumber"

			    					}];
			    					for (var index = 0; dcsCols.length > index; index++) {
			    						var currentRow = dcsCols[index];
			    						if (currentRow.AttributeName != null
			    								&& currentRow.LowerLimit != null
			    								&& currentRow.UpperLimit != null) {
			    							dcsCols[index].ModifiedAttributeName = currentRow.AttributeName
			    							+ "["
			    							+ roundUsing(Math.floor, currentRow.LowerLimit, 3)
			    							+ " - "
			    							+ roundUsing(Math.floor, currentRow.UpperLimit, 3)
			    							+ ","
			    							+ "Def:"
			    							+ currentRow.DefaultValue
			    							+ "]";
			    							firstColumn
			    							.push(dcsCols[index]);
			    						} else if (currentRow.AttributeName != null) {
			    							dcsCols[index].ModifiedAttributeName = currentRow.AttributeName
			    							+ "["
			    							    + "Def:"
			    							    + currentRow.DefaultValue
			    							    + "]";
			    							firstColumn
			    							.push(dcsCols[index]);
			    						}

			    						if (currentRow.AttributeType != null
			    								&& currentRow.AttributeType == "LocalDate")

			    						{
			    							dcsCols[index].ModifiedAttributeName = currentRow.AttributeName;
			    						}
			    					}
			    					
			    									
			    					dcsCols = firstColumn;
			    					runtimeDCS = dcsCols;
			    					console.log("dcsCols", dcsCols);


			    					var viewData = {};
									viewData.EntityName = dcsNameCombo.getSelectedItem().getText();
									viewData.Cmd = "EQPGET";
									viewData.EquipmentName = equipmentNameCombo.getSelectedItem().getText(); 
			    				

			    					$.ajax({
			    						type : "POST",
			    						url : "/AtachiNGIMES/xsds/shopfloor/AddOrRemoveDCSDataService.xsjs",

			    						contentType : "application/json",
			    						data : JSON.stringify(viewData),
			    						dataType : "json",
			    						
			    						success : function(data) {
			    							console.log("dcsVals"+
			    									JSON.stringify(data)+data.length);
			    							dcDataTable.removeAllColumns();
			    							
			    							for (var i = 0; i < data.length; i++) {

			    								for (key in data[i]) {
			    									var textValue = data[i][key];

			    									if (typeof textValue !== "object"
			    											&& typeof textValue === "string"
			    											&& textValue
			    											.indexOf("/Date(") > -1) {

			    										var startIndex = textValue
			    										.indexOf("(");
			    										var endIndex = textValue.indexOf(")");
			    										var tempValue = textValue.substring(startIndex + 1,endIndex);
			    										var tempDate = new Date(parseInt(tempValue));

			    										data[i][key] = tempDate.toDateString();
			    									}
			    								}
			    							}

			    							dcsModel.setData({dcsRows : data});
			    							sap.ui.getCore().setModel(dcsModel);
			    							
			    							var columnList = new sap.m.ColumnListItem();
			    							columnList.destroyCells(); 
			    							for (var i = 0; i < dcsCols.length && i<5; i++) {
			    								
			    								dcDataTable.addColumn(new sap.m.Column({
			    									header : new sap.m.Label({
			    										text : dcsCols[i].ModifiedAttributeName
			    									})
			    								}));
			    								columnList.addCell(new sap.m.Text({
			    									text : {
			    										path : dcsCols[i].AttributeName
			    									}
			    								}));
			    							}
			    							

			    							
			    							dcDataTable.bindItems({
			    				                path: "/dcsRows/",
			    				                template: columnList,
			    				                
			    				            });
			    						
			    							
			    							//
			    							//dcDataTable.bindAggregation("items", { path: "/dcsRows", template : dcsTemplate});//bindRows("/dcsRows");
			    							
			    						},error : function(response) {
			    							console.log("Request Failed==>",response);
			    							if (response.responseText.indexOf('<html>') == -1)
			    								console.log(JSON.stringify(response.responseText));
			    							else
			    								console.log("Invalid Service Name");
			    						},

			    					});
			    				}
			    			
			    			},error : function(response) {
			    				console.log("Request Failed==>",response);
			    				if (response.responseText.indexOf('<html>') == -1)
			    					console.log(JSON.stringify(response.responseText));
			    				else
			    					console.log("Invalid Service Name");
			    			}

			    		});

			    	
}
			    function roundUsing(func, number, prec) {
			        var tempnumber = number * Math.pow(10, prec);
			        tempnumber = func(tempnumber);
			        return tempnumber / Math.pow(10, prec);
			    }
			    function addDCS() {
			    	saveDCSButton.setVisible(true);
			    	var showDCSBox = sap.ui.getCore().byId("dcsBox");
			    	showDCSBox.removeAllItems();
			                console.log("runtimeDCS11",runtimeDCS);
			                if (runtimeDCS != null) {
			                  for (var index = 0; index < runtimeDCS.length; index++) {

			                    if (runtimeDCS[index].AttributeName != null
			                            && runtimeDCS[index].AttributeName != ""
			                            && runtimeDCS[index].AttributeName != "SerialNumber") {
			                      var label = new sap.m.Label()
			                              .setText(runtimeDCS[index].ModifiedAttributeName).addStyleClass('label3');
			                      var textTF = sap.ui.getCore().byId(
			                              runtimeDCS[index].AttributeName);

			                      if (textTF == "undefined"
			                              || textTF == null)
			                        {
			                        if (runtimeDCS[index].AttributeType == "LocalDate") {
			                            textTF = new sap.m.DateTimeInput(
			                                    runtimeDCS[index].AttributeName,
			                                    {
			                                    	type : sap.m.DateTimeInputType.DateTime});

			                          } else {
			                          textTF = new sap.m.Input(
			                                  runtimeDCS[index].AttributeName);

			                        }
			                        }
			                      
			                      else
			                        {
			                        textTF.destroy();
			                        if (runtimeDCS[index].AttributeType == "LocalDate") {
			                          textTF = new sap.m.DateTimeInput({ type : sap.m.DateTimeInputType.DateTime});
			                        	  /*new sap.ui.commons.DatePicker(
			                                  runtimeDCS[index].AttributeName,
			                                  {
			                                    width: "10em",
			                                    value: {
			                                      path: "/dateValue",
			                                      type: new sap.ui.model.type.Date(
			                                              {pattern: "yyyy-MM-dd"})}});*/

			                        } else {
			                          textTF = new sap.m.Input(
			                                  runtimeDCS[index].AttributeName);

			                        }
			                        }
			                      textTF.setValue(runtimeDCS[index].DefaultValue);
			                      showDCSBox.addItem(label);
			                      showDCSBox.addItem(textTF);
			                      //dcsItemLayout.createRow(label, textTF);
			                      console.log("New row created with ",
			                              runtimeDCS[index].AttributeName);

			                    }

			                  }
			                  
			                  showDCSBox.addItem(saveDCSButton);

			                }
			                dcsDialog.open();
			              }
			    function saveDCSData() {
		            console.log("Saving data inprograss...");
		            var dcsName = dcsNameCombo.getSelectedItem().getText();
		            var saveFlag = true;
		            console.log("runtimeDCS",
		                    runtimeDCS);
		            try {
		              if (runtimeDCS != null) {
		                var dcsData = {};
		                for (var index = 0; index < runtimeDCS.length; index++) {
		                  
		                  console.log("index DCS="+index);
		                  var cureentDCSObj=runtimeDCS[index];
		                  var attributeNameId = cureentDCSObj.AttributeName.replace(/\s+/g, '');
		                  var attributeName = cureentDCSObj.AttributeName;
		                  var attributeType = cureentDCSObj.AttributeType;
		                  if (attributeName != null
		                          && attributeName != ""
		                          && attributeName != "SerialNumber") {

		                    var textTF = sap.ui.getCore().byId(attributeNameId);
		                    
		                    console.log("textTF--="+textTF);
		                    var ItemValue = textTF.getValue();
		                   
		                    if (ItemValue != null
		                            && ItemValue != "") {
		                      switch (attributeType) {
		                      case "String":
		                        if (ItemValue.length <= cureentDCSObj.Length) {
		                          dcsData[attributeName] = ItemValue;
		                        } else {
		                          textTF.setValueState(sap.ui.core.ValueState.Error);
		                          console.log(cureentDCSObj.Length
		                                          + " characters only allowed for "
		                                          + attributeName);
		                          saveFlag = false;
		                        }
		                        break;
		                      case "Integer":
		                        var currentValue = parseInt(ItemValue);
		                        var lowVal=cureentDCSObj.LowerLimit;
		                        var upVal=cureentDCSObj.UpperLimit;
		                       
		                        dcsData[attributeName] = parseInt(ItemValue);

		                        if (currentValue >= lowVal
										&& currentValue <= upVal) {
									textTF
											.setValueState(sap.ui.core.ValueState.OK);

								} else {
									if(ItemValue != '' && ItemValue.charAt("0") != " " && (!ItemValue.match(ValidationRegex.ATA_205_FLOAT ))){
									/*checkAndCreateNCRLog(
											dcsName,
											attributeName,
											currentValue,
											lowVal,
											upVal);*/

								}}
		                        break;
		                      case "Boolean":
		                        dcsData[attributeName] = ItemValue;
		                        break;

		                      case "DecimalFloat":

		                        var currentValue = parseFloat(ItemValue);
		                        var lowVal=cureentDCSObj.LowerLimit;
		                        var upVal=cureentDCSObj.UpperLimit;
		                       
		                        dcsData[attributeName] = parseInt(ItemValue);

		                        if (currentValue >= cureentDCSObj.LowerLimit
		                                && currentValue <= cureentDCSObj.UpperLimit) {
		                          textTF.setValueState(sap.ui.core.ValueState.OK);
		                         

		                        } else {
										 if (ItemValue != '') {
											checkAndCreateNCRLog(dcsName,
													attributeName, currentValue,
													lowVal, upVal);
										}
		                        }
		                        break;
		                      case "LocalDate":

		                        dcsData[attributeName] = new Date(ItemValue);
		                        	
		                        break;

		                      default:
		                        console.log("Problem in the dataType= "
		                                        + attributeType
		                                        + " and its name = "
		                                        + attributeName);

		                      }
		                    }
		                  }

		                }
		                if (saveFlag) {
		                	console.log("ItemValue",ItemValue);
		                	if(ItemValue != '' && ItemValue.charAt("0") != ""){
		    		            var dcsName = dcsNameCombo.getSelectedItem().getText();
		                		var viewData = {};
								viewData.EntityName = dcsName;
								viewData.Cmd = "EQPADD";
								viewData.EquipmentName = equipmentNameCombo.getSelectedItem().getText();
								viewData.OperationName = SHOPFLOOR_OPERATION_NAME;
								viewData.EquipmentLogId = oSearch.getValue();
								viewData.JSONData = dcsData;
		                              		$
		                      				.ajax({
		                      					type : "POST",
		                      					url : "/AtachiNGIMES/xsds/designer/AddOrRemoveDCSDataService.xsjs",

		                      					contentType : "application/json",
		                      					data : JSON.stringify(viewData),
		                      					dataType : "json",

		                      					success : function(data) {
		                      						console.log("result..",data);
		                      						console.log(data);
		                      						initializeGrid();
		                      						
		                      						//cancelAll();
		                      						dcsDialog.close();
		                      						sap.m.MessageToast.show('New Record Saved Successfully.');
		                      					}});
		                                 
		                	}else{
		                		sap.m.MessageToast.show("Please Correct input Fields");
							}

							}
						}
					} catch (exception) {
		              console.log("Error:"
		                              + exception.message);
		            }

		          }
			    
			  
			    function removeDCSItem() {
			    	var serialno = serialNumberValue;
			    if(serialno != null){
		            var dcsName = dcsNameCombo.getSelectedItem().getText();
			    	var viewData = {};
			    	viewData.EntityName = dcsName;
			    	viewData.SerialNumber = serialno;
			    	viewData.Cmd = "REMOVE";

			    	$.ajax({
			    		type : "POST",
			    		url : "/AtachiNGIMES/xsds/designer/AddOrRemoveDCSDataService.xsjs",

			    		contentType : "application/json",
			    		data : JSON.stringify(viewData),
			    		dataType : "json",

			    		success : function(data) {
			    			sap.m.MessageToast.show("Result : "+ data);
			    			initializeGrid();
			    			//cancelAll();
			    			//sap.m.MessageToast.show('Record Deleted Successfully.');
			    			serialno = null;
			    			
			    		},
			    		error : function(response) {
			    			console.log("Request Failed==>", response);
			    			if (response.responseText.indexOf('<html>') == -1)
			    				console.log(JSON.stringify(response.responseText));
			    			else
			    				console.log("Invalid Service Name");
			    		},

			    	});

			    }
			    else{
			    	sap.m.MessageToast.show('No records selected.');
			    }
			    }
			    
			    //--------------- Check List ----------------------------////////////////////////
			    
			    function getCheckListData() {
	                   
					  
					  
					console.log("ffdsfdfsd");
			           
			           var equipmentName = equipmentNameCombo.getSelectedItem().getText();
			         
			          // checkListDataItemLayout.removeAllRows();
				    	 if(equipmentName != null){
				    	var viewData = {};
						viewData.EntityName = "ConfigurationValues";
						viewData.Condition = [
								
								{
									ColumnName : "EntityName",
									Value : equipmentName
								},
								{
									ColumnName : "ConfigurationAttribute.EntityType",
									Value : "Equipment"
								},
								{
									ColumnName : "ConfigurationAttribute.AttributeName",
									Value : "CheckList"
								} ];
						viewData.Projection = {
							AttributeValues : true
							
						};
			
				    $
						 .ajax({
								type : "POST",
								url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
			
								contentType : "application/json",
								data : JSON
										.stringify(viewData),
								dataType : "json",
			
								success : function(
										datavalue) {
			
									var results = datavalue;
			
									if (results != null
											&& results.length > 0) {
										checkListCombo.removeAllItems();
										console
												.log(
														"DataCollectionSet",
														datavalue);
										for (var index = 0; index < results.length; index++) {
										
										var configDCSString = results[index].AttributeValues;
												var configDCSStringArray = configDCSString
														.split(";");
												console
														.log(
																"configDCSStringArray..",
																configDCSStringArray);
												for (var indexDCS = 0; indexDCS < (configDCSStringArray.length - 1); indexDCS++) {
													
													if (configDCSStringArray[indexDCS] != "")
														checkListCombo
																.addItem(new sap.ui.core.ListItem(
																		{
																			text : configDCSStringArray[indexDCS]
																		}));
													
												}
												try
												{
													checkListCombo.fireChange();	
												}catch(exception)
												{
													console.log("Ignore this Message="+exception.message);
												}
										}
									}
			
								},
								error : function(
										response) {
									console
											.log(
													"Request Failed==>",
													response);
									if (response.responseText
											.indexOf('<html>') == -1)
										console.log(JSON
														.stringify(response.responseText));
									else
										console.log("Invalid Service Name");
								}
			
							});
				    	 }
						  
					  }
			    
			    
			    function checklistItemChange(){
			    	  /*checkListCombo.attachChange(function() {*/
			    
			    	    showTab = sap.ui.getCore().byId("showEquipmentTable");
			    	    showTab.removeAllItems();
				    	showTab.addItem(selectionLabel);
				    	showTab.addItem(selectionNameCombo);
				    	showTab.addItem(equipmentNameLabel);
				    	showTab.addItem(equipmentNameCombo);
				    	showTab.addItem(checkListLabel);
				    	showTab.addItem(checkListCombo);
				    	checkListLabel.setVisible(true);
				    	checkListCombo.setVisible(true);
			    	    checkListArray = [];
			    	    checkBoxListArray = [];
			    	    var checkListName = checkListCombo.getSelectedItem().getText();
			     
	                      var viewData = {};
	                  	  viewData.EntityName = "CheckListItems";
	                  	  viewData.Condition = [{ColumnName : "CheckListName",Value :checkListName}];
	                  	  viewData.Projection = {CheckListItemName:true};
	                  		$.ajax({
	          					type : "POST",
	          					url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
	          					contentType : "application/json",
	          					data : JSON.stringify(viewData),
	          					dataType : "json",
	          					success : function(data) {
	                                        checkListItemsList = data;
	                                        console.log('checkListItemsList-',checkListItemsList);
	                                        var viewData = {};
	                                  	  viewData.EntityName = "EQPCheckListData";
	                                  	  viewData.Condition  = [{ColumnName : "CheckListName",Value :checkListName},{ColumnName : "EquipmentLogId",Value :oSearch.getValue()}];
	                                  	  viewData.Projection = {CheckListItemName:true,CheckListItemValue:true};
	                                  		$.ajax({
	                          					type : "POST",
	                          					url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",

	                          					contentType : "application/json",
	                          					data : JSON.stringify(viewData),
	                          					dataType : "json",

	                          					success : function(data) {
	                                                
	                                                var checkListDataList = data;
	                                                console.log('checkListDataList-',checkListDataList);
	                                              
	                                                if (checkListItemsList != null) {
	                                                  var flag = false;
	                                                  for (var index = 0; index < checkListItemsList.length; index++) {
	                                                    flag = false;
	                                                    if (checkListDataList != null) {
	                                                      for (var indexInner = 0; indexInner < checkListDataList.length; indexInner++) {
	                                                        if (checkListItemsList[index].CheckListItemName == checkListDataList[indexInner].CheckListItemName) 
	                                                        {
	                                                          var checkBox = new sap.m.CheckBox(
	                                                                  {
	                                                                    text: checkListDataList[indexInner].CheckListItemName,
	                                                                    selected: stringToBoolean(checkListDataList[indexInner].CheckListItemValue),
	                                                                    select: CheckboxClick,
	                                                                    width:'250px'}).addStyleClass("sapMLabel");
	                                                          showTab.addItem(checkBox);
	                                                          checkBoxListArray[checkBoxListArray.length] = checkBox;
	                                                          flag = true;
	                                                        }

	                                                      }
	                                                    }
	                                                    if (!flag) {
	                                                      var checkBox = new sap.m.CheckBox(
	                                                              {
	                                                                text: checkListItemsList[index].CheckListItemName,
	                                                                select: CheckboxClick,
	                                                                width:'250px'}).addStyleClass("sapMLabel");
	                                                      showTab.addItem(checkBox);
	                                                      //checkBoxListArray[checkBoxListArray.length] = checkBox;
	                                                    }
	                                                  }

	                                                }
	                                                showTab.addItem(saveChecklist);
	                                              
	                                              },error : function(response) {
	                                							console.log("Request Failed==>",response);
	                              							if (response.responseText.indexOf('<html>') == -1)
	                              								console.log(JSON.stringify(response.responseText));
	                              							else
	                              								console.log("Invalid Service Name");
	                              						}

	                                      });

	                    },error : function(response) {
							console.log(
									"Request Failed==>",
									response);
							if (response.responseText
									.indexOf('<html>') == -1)
								console.log(JSON.stringify(response.responseText));
							else
								console.log("Invalid Service Name");
						}
	          				});
	                  		
	             
			    	}
			    
			  
			        
			    
			    function CheckboxClick(event) {
			    	  var data = {};
			    	  var attrName = event.getSource().getText();
			    	  var value = event.getSource().getSelected();
			    	  data.KeyValue = attrName;
			    	  data.Value = value;
			    	  checkListArray[checkListArray.length] = data;
			    	  console.log('checkListArray--', checkListArray);
			    	}
			    function stringToBoolean(string)
			    {
			    	switch(string.toLowerCase())
			    	{
			    		case "true": case "yes": case "1": return true;
			    		case "false": case "no": case "0": case null: return false;
			    		default: return Boolean(string);
			    	}
			    }
			    
			    function saveList(){
             		 
                    console.log('checkListArray12--',checkListArray);
                           			  
                  	var dataArray=[];
						
										
						for (var index = 0; index < checkListArray.length; index++) {
							console.log('save button clicked',index);
							var data = {};
							var createJSONData={};
	  						
							//var str = checkListArray[index].KeyValue;
							//console.log('str..',str);
							data.EntityName = "EQPCheckListData";
							data.CheckListName      = checkListCombo.getSelectedItem().getText();
							data.CheckListItemName  = checkListArray[index].KeyValue;;
							data.CheckListItemValue = checkListArray[index].Value.toString();
							
							data.ContextId			= CONTEXT_OBJECT.ContextId;
							data.EquipmentLogId     = oSearch.getValue();
							data.EquipmentName    =  equipmentNameCombo.getSelectedItem().getText();
							data.UserId             = sessionUserId;
							createJSONData.EntityName = checkListCombo.getSelectedItem().getText();
							createJSONData.KeyData = {
									 CheckListName : checkListCombo.getSelectedItem().getText(),
									 EquipmentName : equipmentNameCombo.getSelectedItem().getText(),
									CheckListItemName:checkListArray[index].KeyValue
								};
							createJSONData.JSONEntityData  =   data;
							dataArray[dataArray.length]=createJSONData;
							console.log("index",index);
							console.log('str1...',dataArray);
							
                }
						$.ajax({
      						type : "POST",
      						url : "/AtachiNGIMES/xsds/shopfloor/AddorUpdateEQPCheckListItems.xsjs",
      						contentType : "application/json",
      						data : JSON.stringify(dataArray),
      						dataType : "json",
      						success : function(response) 
      						{
      								
      							sap.m.MessageToast.show(response);
      									 if(response == "No Changes to Modifiy. "){
      									 checkListArray= [];
      									 }
      							
      						},
      						error : function(response) 
      						{
      							console.log("Request Failed==>",response);
      							if (response.responseText.indexOf('<html>') == -1)
      								console.log(JSON.stringify(response.responseText));
      							else
      								console.log("Invalid Service Name");
      							
      						},
      			  });
             
          
            	  }
					  
		    return vbox;
		
			}
		
	  
		}
	});


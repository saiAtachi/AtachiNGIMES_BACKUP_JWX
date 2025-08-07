	sap.ui
	        .jsview(
	                "problem.base.shopfloor.equipmentMaintenanceLog",
	                {
	                    getControllerName: function() {
	                      return "problem.base.shopfloor.equipmentMaintenanceLog";
	                    },
	  createContent: function(oController) {
		  
		  // variable declaration
		// var equipmentNameCombo = null;
		 var dcsEquipmentNameLabel = null;
		 var dcsEquipmentNameCombo = null;
		 var equipmentIdLabel = null;
		 var equipmentIdTF = null;
		 
		 var maintenanceStartTimeFlage = true;
		 var maintenanceEndTimeFlage = true;
		 var ServerResponse = null;
		 var serverResponse = null;
		 var dcsNameCombo = null;
		 var serialNumberValue = 0;
		 var eDcsDataTable = null;
		 var dcsDataModel = null;
		 var equipmentCheckedBy = ""; 
		 var checkListEqip =null;
		 var equipmentnameTableModel = null;
		 var eqpCheckedFlag = true;
		 
		 selectionLabel = new sap.ui.commons.Label({text : "Select Equipment Activity:"});
		 activityCombo = new sap.ui.commons.DropdownBox({
			
				
			   change:function(oEvent)
	           {
				   var selectedValue = activityCombo.getValue();
				   if(selectedValue =="CheckList"){
					   
					   layoutEquipment.removeAllRows();
					   serverResponse.setText("");
					   ServerResponse.setText("");
					    layoutEquipment.createRow( equipmentlogNumberLabel ,equipmentlogNumber);
						layoutEquipment.createRow( equipmentlogIDLabel ,oSearch);
						layoutEquipment.createRow(selectionLabel,activityCombo);
						layoutEquipment.createRow("","");
					    
					    layoutEquipment.createRow(checklistTitleMLC);
					    layoutEquipment.createRow(checkListEqp, checkListEqip);
					   
	
					    layoutEquipment.createRow(checkListItemNameLabel,checkListItemNameCombo);
					    layoutEquipment.createRow(serverResponseMLC);
					    layoutEquipment.createRow(dcsserverResponseMLC);
					   
					    layoutEquipment.createRow(saveButton,cleanButton);
					    
					 
				   }else if(selectedValue =="DCS"){
					   
					   layoutEquipment.removeAllRows();
					   serverResponse.setText("");
					   ServerResponse.setText("");
					   checkListDataItemLayout.removeAllRows();
					   eDcsDataTable.unbindColumns();
					    layoutEquipment.createRow( equipmentlogNumberLabel ,equipmentlogNumber);
						layoutEquipment.createRow( equipmentlogIDLabel ,oSearch);
						layoutEquipment.createRow(selectionLabel,activityCombo);
						layoutEquipment.createRow("","");
						
						layoutEquipment.createRow(fromTitleMLC);
					    layoutEquipment.createRow(dcsEquipmentNameLabel,dcsEquipmentNameCombo);
					    layoutEquipment.createRow(dcsNameLabel,dcsNameCombo);
					  
					    layoutEquipment.createRow(addDCSButton,removeDCSButton);
					    layoutEquipment.createRow(serverResponseMLC);
					    layoutEquipment.createRow(dcsserverResponseMLC);
					    
					    layoutEquipment.createRow(dcsStatusCellMLC);
					    
				   }else{
					   layoutEquipment.removeAllRows();
					   serverResponse.setText("");
					   ServerResponse.setText("");
					    checkListDataItemLayout.removeAllRows();
						layoutEquipment.createRow( equipmentlogNumberLabel ,equipmentlogNumber ,"",equipmentlogIDLabel ,oSearch);
						layoutEquipment.createRow(selectionLabel,activityCombo,"",equipmentIdLabel,equipmentIdTF);
						layoutEquipment.createRow("","");
						layoutEquipment.createRow(equipmentNameLabel, equipmentNameCombo,"",productLabel,productDropdownBox);
					    layoutEquipment.createRow(reasonCodeLabel, reasonCodeCombo,"" , statusLabel, statusDropdownBox );
						layoutEquipment.createRow(calibrationLable,calibrationCB);
					    layoutEquipment.createRow(maintenanceStartTimeLabel, maintenanceStartTimeTF,stime,maintenanceEndTimeLabel, maintenanceEndTimeTF,etime); 
					    layoutEquipment.createRow(commentLabel,commentArea,"",ManagerLable,managerCB);
					    layoutEquipment.createRow(createEquipmentLogButton);layoutEquipment.createRow(serverResponseMLC);
					    layoutEquipment.createRow(dcsserverResponseMLC);
					    layoutEquipment.createRow(equipmentStatusCellMLC);
				   }
				   
				 
				   
				   
	           }
			 
		 });
		 
		
		 checkListEqip = new sap.ui.commons.DropdownBox({});
			for(var index=0;index<EquipmentMaintenanceLog_Category.length;index++){
				activityCombo.addItem(new sap.ui.core.ListItem({text:EquipmentMaintenanceLog_Category[index]}));
			}
			 activityCombo.addItem( new sap.ui.core.ListItem({text: "DCS",
		         key: "DCS"}));
			 activityCombo.addItem( new sap.ui.core.ListItem({text: "CheckList",
		      key: "CheckList"}));
		 
		 dcsEquipmentNameLabel = new sap.ui.commons.Label({text : "EquipmentName:"});
		 dcsEquipmentNameCombo = new sap.ui.commons.DropdownBox({});
		  var equipmentNameTemplate = new sap.ui.core.ListItem({
		      text : "{equipmentName>EquipmentName}"
		   	    });
			equipmentIdLabel = new sap.ui.commons.Label({
				text : "Equipment Id:",
				labelFor : "equipmentIdTF"
			});
		    equipmentIdTF =  new sap.ui.commons.TextField();
		    equipmentIdTF.setEditable(false);
			
			serverResponse = new sap.ui.commons.TextView({
				
				design : sap.ui.commons.TextViewDesign.H5
			});
			ServerResponse = new sap.ui.commons.TextView({
				
				design : sap.ui.commons.TextViewDesign.H5
			});
		  // this function is use to get equipment name and attach into equipment combobox.
		    getEquipmentname();
		    function getEquipmentname(){ 
		    	
		    	var viewData = {};
				viewData.EntityName = "Equipment";
				viewData.Condition = {};
				
				viewData.Projection = {EquipmentName:true,EquipmentId:true};
				
				equipmentNameModel = new sap.ui.model.json.JSONModel();
		    $
				 .ajax({
					type : "POST",
					url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
	
					contentType : "application/json",
					data : JSON.stringify(viewData),
					dataType : "json",
	
					beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
						
						equipmentNameCombo.removeAllItems();
						 equipmentNameModel.setData({
			                    equipmentNameValues : data
			                  });
						 var result = data;
							
							  for(var indexEQP = 0; indexEQP < result.length; indexEQP++){
								  equipmentNameCombo.addItem(new sap.ui.core.ListItem(
											{
												text : result[indexEQP].EquipmentName
											}));
								
							  }
							equipmentIdTF.setValue(result[0].EquipmentId);  
			                     
						  sap.ui.getCore().setModel(equipmentNameModel,"equipmentName");
		                //  equipmentNameCombo.bindItems("equipmentName>/equipmentNameValues",equipmentNameTemplate);
		                  dcsEquipmentNameCombo.bindItems("equipmentName>/equipmentNameValues",equipmentNameTemplate);
		                  checkListEqip.bindItems("equipmentName>/equipmentNameValues",equipmentNameTemplate);
		              	try
						{
		              	  equipmentNameCombo.fireChange(); 
		              	  dcsEquipmentNameCombo.fireChange();
		                  getdcs();
		              	  checkListEqip.fireChange();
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
		    //////////////////////////////////////////////// Equipment Maintenance Log //////////////////////////////////////////////   
			
		    var equipmentlogNumberLabel = new sap.ui.commons.Label({
		        
		        text: "Create EquipmentLogId :"
		      });
		      
		  var equipmentlogNumber = new sap.ui.commons.Button({
			  
			  text : "Create EquipmentLogId",
			  style : sap.ui.commons.ButtonStyle.Accept,
			  press: createEquipmentLogId
			  
			  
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
	
						beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
							console.log("data---",data);
							ServerResponse.setText("Equipment LogId Created Successfully.");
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
	
						beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
							var result = data.length;
							
							console.log("data---",data);
							console.log("result---",result);
							oSearch.setValue(data[result-1].EquipmentLogId);
							oSearch.setEditable(false);
							 getEquipmentname();
							 getReasoncode();
							 setStatus();
							 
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
	  
	var equipmentlogIDLabel = new sap.ui.commons.Label({
	      
	      text: "Equipment LogId:"
	    });
	
	var oSearch = new sap.ui.commons.SearchField({
								enableListSuggest : false,
								enableClear : true,
								startSuggestion : 0,
								search : function(oEvent) {
									var selectedValue = activityCombo.getValue();
									var filterValue = oEvent.getParameter("query");
									if (filterValue != "") {
										
										getEquipmentLogTable(filterValue + "%");
										if(selectedValue == "DCS"){
											initializeGrid();
										}
	
									} else if(selectedValue == "Equipment Maintenance") {
										getEquipmentname();
										getReasoncode();
										setStatus();
										getEquipmentnameTable();
									}else{
										
										    checkListEqip.fireChange();
										    checkListItemNameCombo.fireChange();
										   
									}
	
								},
	
								suggest : function(oEvent) {
									var selectedValue = activityCombo.getValue();
									var filterValue = oEvent.getParameter("value");
									if (filterValue != "") {
									
										getEquipmentLogTable(filterValue + "%");
										if(selectedValue == "DCS"){
											initializeGrid();
										}
									} else if(selectedValue == "Equipment Maintenance") {
										
										getEquipmentname();
										getReasoncode();
										setStatus();
										getEquipmentnameTable();
										
									}else{
										
									    checkListEqip.fireChange();
									    checkListItemNameCombo.fireChange();
									   
								}
								}
	});
							
						function setStatus(){
							console.log("setStatus");
							 statusDropdownBox.removeAllItems();
							 statusDropdownBox.addItem( new sap.ui.core.ListItem({text: "UP",
					                key: "UP"}), new sap.ui.core.ListItem({text: "Down",
						                key: "Down"}));
																			 
							}
	  var equipmentNameLabel = new sap.ui.commons.Label({
	      
	      text: "Equipment Name:"
	    });
	    
	    equipmentNameCombo = new sap.ui.commons.DropdownBox(
	            {
	              change: function(){
	            	 
	                      getStatus();
	            	  
	            	var viewData = {};
	      			viewData.EntityName = "Equipment";
	      	        viewData.Condition = [{ColumnName : "EquipmentName",Value : equipmentNameCombo.getValue()}];
	      			viewData.Projection = {EquipmentId:true};
	      			$
	      					.ajax({
	      						type : "POST",
	      						url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
	      						
	      						contentType : "application/json",
	      						data : JSON
	      								.stringify(viewData),
	      						dataType : "json",
	      	
	      						beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
	      							var result = data;
	      							
	      							equipmentIdTF.setValue(result[0].EquipmentId);  
	      							 
	      						}
	      					});
	            }
	        
	            });
	    
	    
	 var reasonCodeLabel = new sap.ui.commons.Label({
	      
	      text: "Reason Code:"
	    });
	    
	    var reasonCodeCombo = new sap.ui.commons.DropdownBox(
	            
	            {
	              change: function(){
	             getStatus();
	
	              }
	            }  
	    );
	   var reasonCodeTemplate = new sap.ui.core.ListItem({
	      text : "{reasonCodeName>ReasonCodesName}"
	    
	    });
	 
	   
	  var statusLabel = new sap.ui.commons.Label({
	      
	      text: "Status:"
	    });
	    
	  var statusDropdownBox = new sap.ui.commons.DropdownBox({
	    items: [
	      
	        new sap.ui.core.ListItem({text: "UP",
	          key: "UP"}),
	        new sap.ui.core.ListItem({text: "Down",
	          key: "Down"}),
	        ]
	  });
 var productLabel = new sap.ui.commons.Label({
	      
	      text: "Product Name:"
	    });
	    
var productDropdownBox = new sap.ui.commons.DropdownBox({ });

	    
	    var maintenanceStartTimeLabel = new sap.ui.commons.Label({
		      text : "Maintenance StartDate:"
		    });
		   var maintenanceStartTimeTF = new sap.ui.commons.TextField({}).setTooltip("Select Date");
		 maintenanceStartTimeTF.setEditable(false);
		      
		    var stime = new sap.ui.commons.Button({
		        text: "",
		        icon : "images/cal.gif",
		        style : sap.ui.commons.ButtonStyle.Accept,
		        press: startTime
		     });
		    // this function is use to select start Date and time.
		  	function startTime()
		    {

		    	console.log("hiii...");
		    	
		    	var pageHTML = new sap.ui.core.HTML({
		      	 	 content:'<head>'+
		      	 	'<meta charset="utf-8" />'+
				     '<meta http-equiv="X-UA-Compatible" content="IE=edge,chrome=1" />'+
				     '<title>index</title>'+
				     '<meta name="description" content="" />'+
				     '<meta name="author" content="Christoph Oberhofer" />'+
		      	 '<body bgcolor="#FFFFFF" text="#000000" link="#0000FF" vlink="#800080" alink="#FF0000">'+
		      	 '<table width="200" cellspacing=0 border="0" cellpadding="0" align="center" summary="">'+
		    		 ' <tr>'+
		    		  '<td>'+
		    		  	'<div class="subtitle">Date Time Picker</div>'+
		    		  	'</td>'+
		    		  '</tr>'+
		    		 '<tr>'+
		    		  '<td>'+
		    		  	'<input type="Text" id="demo1" maxlength="25" size="25">'+
		    		  '<a href="javascript:NewCal()">'+
		    		  	'<img src="images/cal.gif" width="16" height="16" border="0" alt="Pick a date"></a>'+
		    		  	'</td>'+
		    		 '</tr>'+
		    		 
		    	  	'</table>'+
		    	'<script src="com/atachi/base/shopfloor/datetimepicker.js" type="text/javascript"></script>'+
		      	  '</body>'
		    	
		    });
		    	 timeDialog = new sap.ui.commons.Dialog({	    	
		 	    	
		 	    });
		    	 
		    	var beginButton = new sap.ui.commons.Button({
			    		text : "Close",
			    		press : function() {
			    			var text = document.getElementById("demo1").value;
			    			console.log("text",text);
			    			maintenanceStartTimeTF.setValue(text);
			    			
			    			timeDialog.removeAllContent();
			    			timeDialog.removeContent(pageHTML);
			    		    pageHTML = new sap.ui.core.HTML({content:''});
			    			
			    			   timeDialog.close();
			    	
			    		}
			    	});
		    
		    	timeDialog.setTitle("Date");
			    timeDialog.removeAllContent();
			    timeDialog.changeView = function(oView) {
					this.removeAllContent();
					this.addContent(oView);
				};
			    timeDialog.addContent(pageHTML);
			    timeDialog.open();
			    
			    timeDialog.addButton(beginButton);
				var equipmentItemLayout = new sap.ui.commons.layout.MatrixLayout(
						{
							width : '250px',
							columns : 3,
							widths : [ '100px', '150px', '40px' ]
		
						});
				timeDialog.addContent(equipmentItemLayout);
		
		    
		    
		    }
				
			
		    maintenanceStartTimeTF.attachChange(
					function(oEvent){
						maintenanceStartTimeFlage = false;
						if(oEvent.getParameter("invalidValue")){
							oEvent.oSource.setValueState(sap.ui.core.ValueState.Error);
						}else{
							oEvent.oSource.setValueState(sap.ui.core.ValueState.None);
							maintenanceStartTimeFlage = true;
		
						}
					}
			);
		    
		   
		    var maintenanceEndTimeLabel = new sap.ui.commons.Label({
		      text : "Maintenance EndDate:"
		    });
		    
		    var maintenanceEndTimeTF = new sap.ui.commons.TextField({}).setTooltip("Select Date");
		   maintenanceEndTimeTF.setEditable(false);
		    var etime = new sap.ui.commons.Button({
		        text: "",
		        icon : "images/cal.gif",
		        style : sap.ui.commons.ButtonStyle.Accept,
		        press: endTime
		     });
		    // this function is use to select end date and time.
		    function endTime()
		    {
		    	console.log("hiii...");
		    	
		    	var pageHTML = new sap.ui.core.HTML({
		      	 	 content:'<head>'+
		      	 	'<meta charset="utf-8" />'+
				     '<meta http-equiv="X-UA-Compatible" content="IE=edge,chrome=1" />'+
				     '<title>index</title>'+
				     '<meta name="description" content="" />'+
				     '<meta name="author" content="Christoph Oberhofer" />'+
		      	 '<body bgcolor="#FFFFFF" text="#000000" link="#0000FF" vlink="#800080" alink="#FF0000">'+
		      	 '<table width="200" cellspacing=0 border="0" cellpadding="0" align="center" summary="">'+
		    		 ' <tr>'+
		    		  '<td>'+
		    		  	'<div class="subtitle">Date Time Picker</div>'+
		    		  	'</td>'+
		    		  '</tr>'+
		    		 '<tr>'+
		    		  '<td>'+
		    		  	'<input type="Text" id="demo1" maxlength="25" size="25">'+
		    		  '<a href="javascript:NewCal()">'+
		    		  	'<img src="images/cal.gif" width="16" height="16" border="0" alt="Pick a date"></a>'+
		    		  	'</td>'+
		    		 '</tr>'+
		    		 
		    	  	'</table>'+
		    	'<script src="com/atachi/base/shopfloor/datetimepicker.js" type="text/javascript"></script>'+
		      	  '</body>'
		    	
		    });
		    	 timeDialog = new sap.ui.commons.Dialog({	    	
		 	    	
		 	    });
		    	 
		    	var beginButton = new sap.ui.commons.Button({
			    		text : "Close",
			    		press : function() {
			    			var text = document.getElementById("demo1").value;
			    			console.log("text",text);
			    			maintenanceEndTimeTF.setValue(text);
			    			
			    			timeDialog.removeAllContent();
			    			timeDialog.removeContent(pageHTML);
			    		    pageHTML = new sap.ui.core.HTML({content:''});
			    			
			    			   timeDialog.close();
			    	
			    		}
			    	});
		    
		    	timeDialog.setTitle("Date");
			    timeDialog.removeAllContent();
			    timeDialog.changeView = function(oView) {
					this.removeAllContent();
					this.addContent(oView);
				};
			    timeDialog.addContent(pageHTML);
			    timeDialog.open();
			    
			    timeDialog.addButton(beginButton);
				var equipmentItemLayout = new sap.ui.commons.layout.MatrixLayout(
						{
							width : '250px',
							columns : 3,
							widths : [ '100px', '150px', '40px' ]
		
						});
				timeDialog.addContent(equipmentItemLayout);
		
		    
		    }
		    
		    maintenanceEndTimeTF.attachChange(
					function(oEvent){
						maintenanceEndTimeFlage = false;
						if(oEvent.getParameter("invalidValue")){
							oEvent.oSource.setValueState(sap.ui.core.ValueState.Error);
						}else{
							oEvent.oSource.setValueState(sap.ui.core.ValueState.None);
							maintenanceEndTimeFlage = true;
		
						}
					}
			);
	  
	 
	    
	    var calibrationLable = new sap.ui.commons.Label({
	      text: "Calibration :",
	      labelFor: "calibrationCB"});
	      calibrationCB = new sap.ui.commons.CheckBox({
	     // checked: "{calibrationConfiguration>Calibration}",
	      change: function() {
	       if (calibrationCB
	                .getChecked()) {
	          calibrationCB.setText("Calibration Active");
	       } else {
	          calibrationCB
	                  .setText("Calibration Inactive");
	        }
	      }
	
	    });
	      
	      var commentLabel = new sap.ui.commons.Label({
		      text : "Comments:"
		    });
	      var commentArea = new sap.ui.commons.TextArea({
				
				tooltip : 'Comments Area',
				width : '155px'
			}); 
		  
	      var ManagerLable = new sap.ui.commons.Label({
		      text: "Checked By :",
		      labelFor: "managerCB"});
		      managerCB = new sap.ui.commons.DropdownBox({});
		      
		  //  ManagerLable.setVisible(false);
		  //  managerCB.setVisible(false);
		      
		      	var viewData = {};
				viewData.EntityName = "Bom";
				viewData.Projection = {BomName:true};
				
				 reasonCodeModel = new sap.ui.model.json.JSONModel();
		    $
				 .ajax({
					type : "POST",
					url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
		
					contentType : "application/json",
					data : JSON.stringify(viewData),
					dataType : "json",
		
					beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
						
						
						for (var indexUserId = 0; indexUserId < (data.length - 1); indexUserId++) {
							
						
							productDropdownBox.addItem(new sap.ui.core.ListItem(
												{
													text : data[indexUserId].BomName
												}));
							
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
	    	
	    	var viewData = {};
			viewData.EntityName = "ApplicationUser";
			//viewData.Condition = [{ColumnName : "EntityName",Value :sessionUserId }];
			
			viewData.Projection = {UserId:true};
			
			 reasonCodeModel = new sap.ui.model.json.JSONModel();
	    $
			 .ajax({
				type : "POST",
				url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
	
				contentType : "application/json",
				data : JSON.stringify(viewData),
				dataType : "json",
	
				beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
					
					
					for (var indexUserId = 0; indexUserId < (data.length - 1); indexUserId++) {
						
					
							managerCB.addItem(new sap.ui.core.ListItem(
											{
												text : data[indexUserId].UserId
											}));
						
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
	    
		    
	    var createEquipmentLogButton = new sap.ui.commons.Button({
	      text: "Create EquipmentMaintenance",
	      style : sap.ui.commons.ButtonStyle.Accept,
	      press: createEquipmentLog
	   });
	    // creating table for equipment maintenance log.
	   var equipmentLogTable = new sap.ui.table.DataTable(
	          {
	        	  width : '1370px',
	        	  visibleRowCount : 10,
	        	  selectionMode : sap.ui.table.SelectionMode.Single,title: "Equipment Maintenance",
	              enableColumnReordering: true,
	              editable : true,
	            });
	        oControl = new sap.ui.commons.TextView().bindProperty(
	           "text", "EquipmentLogId");
	         equipmentLogTable.addColumn(new sap.ui.table.Column({
	         label : new sap.ui.commons.Label({
	           text : "EquipmentLogId ",
	           width:"130px"
	         }),
	         template : oControl,
	         sortProperty : "EquipmentLogId",
	         filterProperty : "EquipmentLogId"
	       }));
	         oControl = new sap.ui.commons.TextView().bindProperty(
	 	            "text", "EquipmentActivity");
	 	        equipmentLogTable.addColumn(new sap.ui.table.Column({
	 	          label : new sap.ui.commons.Label({
	 	            text : "Equipment Activity ",
	 	            width:"150px"
	 	          }),
	 	          template : oControl,
	 	          sortProperty : "EquipmentActivity",
	 	          filterProperty : "EquipmentActivity"
	 	        }));
	 	        
	        oControl = new sap.ui.commons.TextView().bindProperty(
	            "text", "EquipmentObj");
	        equipmentLogTable.addColumn(new sap.ui.table.Column({
	          label : new sap.ui.commons.Label({
	            text : "EquipmentName ",
	            width:"130px"
	          }),
	          template : oControl,
	          sortProperty : "EquipmentObj",
	          filterProperty : "EquipmentObj"
	        }));
	        oControl = new sap.ui.commons.TextView().bindProperty(
		            "text", "EquipmentId");
		        equipmentLogTable.addColumn(new sap.ui.table.Column({
		          label : new sap.ui.commons.Label({
		            text : "EquipmentId ",
		            width:"130px"
		          }),
		          template : oControl,
		          sortProperty : "EquipmentId",
		          filterProperty : "EquipmentId"
		        }));
		        oControl = new sap.ui.commons.TextView().bindProperty(
			            "text", "BomName");
			        equipmentLogTable.addColumn(new sap.ui.table.Column({
			          label : new sap.ui.commons.Label({
			            text : "Product Name",
			            width:"130px"
			          }),
			          template : oControl,
			          sortProperty : "BomName",
			          filterProperty : "BomName"
			        }));
	     oControl = new sap.ui.commons.TextView().bindProperty(
	            "text", "ReasonCodeObj");
	        equipmentLogTable.addColumn(new sap.ui.table.Column({
	          label : new sap.ui.commons.Label({
	            text : "ReasonCode ",
	            width:"130px"
	          }),
	          template : oControl,
	          sortProperty : "ReasonCodeObj",
	          filterProperty : "ReasonCodeObj"
	        }));
	        oControl = new sap.ui.commons.TextView().bindProperty(
	            "text", "Status");
	        equipmentLogTable.addColumn(new sap.ui.table.Column({
	          label : new sap.ui.commons.Label({
	            text : "Status "
	          }),
	          template : oControl,
	          sortProperty : "Status",
	          filterProperty : "Status"
	        }));
	    
	        oControl = new sap.ui.commons.TextView().bindProperty(
	                "text", "Calibrated");
	            equipmentLogTable.addColumn(new sap.ui.table.Column({
	              label : new sap.ui.commons.Label({
	                text : "Calibration "
	              }),
	              template : oControl,
	              sortProperty : "Calibrated",
	              filterProperty : "Calibrated"
	            }));
	        
	        oControl = new sap.ui.commons.TextView().bindProperty(
	                "text", "MaintenanceStartTime");
	            equipmentLogTable.addColumn(new sap.ui.table.Column({
	              label : new sap.ui.commons.Label({
	                text : "MaintenanceStartTime ",
	                width:"200px"
	              }),
	              template : oControl,
	              sortProperty : "MaintenanceStartTime",
	              filterProperty : "MaintenanceStartTime"
	            }));
	            
	        oControl = new sap.ui.commons.TextView().bindProperty(
	                    "text", "MaintenanceEndTime");
	                equipmentLogTable.addColumn(new sap.ui.table.Column({
	                  label : new sap.ui.commons.Label({
	                    text : "MaintenanceEndTime ",
	                    width:"200px"
	                  }),
	                  template : oControl,
	                  sortProperty : "MaintenanceEndTime",
	                  filterProperty : "MaintenanceEndTime"
	          }));
	                
	                oControl = new sap.ui.commons.TextView().bindProperty(
	                        "text", "Duration");
	                    equipmentLogTable.addColumn(new sap.ui.table.Column({
	                      label : new sap.ui.commons.Label({
	                        text : "Duration "
	                      }),
	                      template : oControl,
	                      sortProperty : "Duration",
	                      filterProperty : "Duration"
	              }));
	                    
	                    oControl = new sap.ui.commons.TextView().bindProperty(
	                            "text", "EquipmentCheckedBy");
	                        equipmentLogTable.addColumn(new sap.ui.table.Column({
	                          label : new sap.ui.commons.Label({
	                            text : "CheckedBy "
	                          }),
	                          template : oControl,
	                          sortProperty : "EquipmentCheckedBy",
	                          filterProperty : "EquipmentCheckedBy"
	                  }));   
	                    oControl = new sap.ui.commons.TextView().bindProperty(
	                            "text", "Comments");
	                        equipmentLogTable.addColumn(new sap.ui.table.Column({
	                          label : new sap.ui.commons.Label({
	                            text : "Comments "
	                          }),
	                          template : oControl,
	                          sortProperty : "Comments",
	                          filterProperty : "Comments"
	                  }));
	                       
	                    oControl = new sap.ui.commons.TextView().bindProperty(
	                            "text", "ApplicationUserObj");
	                        equipmentLogTable.addColumn(new sap.ui.table.Column({
	                          label : new sap.ui.commons.Label({
	                            text : "User "
	                          }),
	                          template : oControl,
	                          sortProperty : "ApplicationUserObj",
	                          filterProperty : "ApplicationUserObj"
	                  }));
	                        
	  
	    
	    getReasoncode();
	    // this function is use to get reasoncode and attach into reasoncode combo box.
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
	
				beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
					var result = data;
					 reasonCodeCombo.removeAllItems();
					  for(var indexEQP = 0; indexEQP < result.length; indexEQP++)
						  reasonCodeCombo.addItem(new sap.ui.core.ListItem(
								{
									text : result[indexEQP].ReasonCodesName
								}));
					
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
	    
	   
	    // this function is use to get status of eqiopment and reason code.
	    function getStatus() {
	      var equipmentNameValue =equipmentNameCombo.getValue();
	      var reasoncodeValue = reasonCodeCombo.getValue();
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
	
				beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
					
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
	   getEquipmentnameTable();
	    // this function is use to get equipment data and bind into equipment table.
	    function getEquipmentnameTable(){      
	    	console.log("inside Table");
	    	var viewData = {};
			viewData.EntityName = "EquipmentMaintenanceLog";
			viewData.Condition = {};
			viewData.OrderBy = [ {ColumnName : "EquipmentLogId",Asce:true}];
			viewData.Projection = {EquipmentLogId:true,EquipmentActivity:true,EquipmentObj:true,EquipmentId:true,BomName:true,ReasonCodeObj:true,Status:true,MaintenanceStartTime:true,MaintenanceEndTime:true,Duration:true,Calibrated:true,Comments:true,EquipmentCheckedBy:true,ApplicationUserObj:true};
			
			equipmentnameTableModel = new sap.ui.model.json.JSONModel();
	    $
			 .ajax({
				type : "POST",
				url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
	
				contentType : "application/json",
				data : JSON.stringify(viewData),
				dataType : "json",
	
				beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
					
					console.log("Tabledata--",data);
					equipmentnameTableModel.setData({equipmentNameTableValues: data});
		             equipmentLogTable.setModel(equipmentnameTableModel);
		             equipmentLogTable.bindRows("/equipmentNameTableValues");           
							
	                  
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
	    
	    function getEquipmentLogTable(filterValue){ 
	    	var filtervalue = filterValue;
	    	console.log("inside Table");
	    	var viewData = {};
			viewData.EntityName = "EquipmentMaintenanceLog";
			viewData.Condition = [{ColumnName : "EquipmentLogId",Value : filterValue,ConType:"like"}];
					
			viewData.Projection = {EquipmentLogId:true,EquipmentActivity:true,EquipmentObj:true,BomName:true,ReasonCodeObj:true,Status:true,MaintenanceStartTime:true,MaintenanceEndTime:true,Duration:true,Calibrated:true,Comments:true,EquipmentCheckedBy:true,ApplicationUserObj:true};
			
			equipmentnameTableModel = new sap.ui.model.json.JSONModel();
	    $
			 .ajax({
				type : "POST",
				url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
	
				contentType : "application/json",
				data : JSON.stringify(viewData),
				dataType : "json",
	
				beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
					if (data != null
							&& data.length > 0) {
						ServerResponse.setText("");
					if(data[0].EquipmentObj !="" && data[0].ReasonCodeObj != null)
						{
						equipmentNameCombo.removeAllItems();
						reasonCodeCombo.removeAllItems();
						statusDropdownBox.removeAllItems();
						
						equipmentNameCombo.addItem(new sap.ui.core.ListItem(
								{
									text : data[0].EquipmentObj
								}));
					 reasonCodeCombo.addItem(new sap.ui.core.ListItem(
								{
									text : data[0].ReasonCodeObj
								}));
					var status =  data[0].Status
					 if(status == "UP"){
						 statusDropdownBox.addItem( new sap.ui.core.ListItem({text: "Down",
				                key: "Down"}));
					 }else{
						 statusDropdownBox.addItem( new sap.ui.core.ListItem({text: "UP",
				                key: "UP"}));
					 }
			           
					maintenanceStartTimeTF.setValue(data[0].MaintenanceStartTime);
					maintenanceEndTimeTF.setValue(data[0].MaintenanceEndTime);
					/*if(Calibrated ==  true){
						calibrationCB.setChecked();
					}*/
					commentArea.setValue(data[0].Comments);
					
					console.log("Tabledata--",data);
					equipmentnameTableModel.setData({equipmentNameTableValues: data});
		            equipmentLogTable.setModel(equipmentnameTableModel);
		            equipmentLogTable.bindRows("/equipmentNameTableValues");   
				}
				}else{
					ServerResponse.setText("Invalid EquipmentID");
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
	    
	    equipmentLogTable.attachRowSelect(function(event) {
			var selectedRowIndex = event
					.getParameter("rowContext");
			equipmentLogValue = equipmentnameTableModel.getProperty(
					"EquipmentLogId", selectedRowIndex);
			console.log('Equipment Log Number-'
					+ equipmentLogValue);
			oSearch.setValue(equipmentLogValue);

		});
	    
	    
	    // this function is use to varify input fields.
	   function  verifyInputField(){
		   if(oSearch.getValue()!="" && oSearch.getValue()!= null)
			{
		   if(maintenanceStartTimeTF.getValue() != "" && maintenanceEndTimeTF.getValue() != ""){
			var currentdate = new Date();
			var monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
			                  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
			                ];
			console.log("currentdate-",currentdate);
			//var month = monthNames[currentdate.getMonth()];
			var month = currentdate.getMonth();
			var day = currentdate.getDate();
			var year = currentdate.getFullYear();
			console.log("year-",year);
			var todayDate = day+'/'+month+'/'+year;
			var startDate = maintenanceStartTimeTF.getValue().substring(0,10);
			console.log("startDate-",startDate);
			/*var todayDate = new Date(date); 
		    var newdate = new Date(selecteddate);*/
		    var endDate = maintenanceEndTimeTF.getValue().substring(0,10);
			console.log("endDate-",endDate);
			  var newdate = new Date(startDate);
			  var selecteddate1 = maintenanceEndTimeTF.getValue();
			  var newdate1 = new Date(selecteddate1);
		
			if(Date.parse(startDate) <= Date.parse(todayDate))
			{
				mbox("ERROR","Maintenance Start Date","Invalid Maintenance Start Date");
				return false;
			}
			else if(endDate  < startDate )
			{
				mbox("ERROR","Maintenance End Date","Invalid Maintenance End Date");
				return false;
			}/*else if(newdate1 < todayDate || newdate1 == todayDate)
			{
				mbox("ERROR","Maintenance End Date","Invalid Maintenance End Date");
				return false;
			}*/
			else if(newdate1 < newdate || newdate == newdate1)
			{
				mbox("ERROR","Maintenance End Date","Invalid Maintenance End Date");
				return false;
			}
			
			else if(!maintenanceStartTimeFlage)
			{
				maintenanceStartTimeTF.setValueState(sap.ui.core.ValueState.Error);
			    mbox("ERROR","Maintenance Start Date","Select Valid Maintenance Start Date");
			    return false;
			}
			else if(!maintenanceEndTimeFlage)
			{
				maintenanceEndTimeTF.setValueState(sap.ui.core.ValueState.Error);
			    mbox("ERROR","Maintenance End Date","Select Valid Maintenance End Date");
			    return false;
			}
		return true;
	   }else 
		   return true;
		   }else{
				 
			    mbox("ERROR","Maintenance Log Id","Create Maintenance Log Id or Select From Table.");
			    return false;
		   }
	   }
	    // this function is use to create equipment log.
	    function createEquipmentLog() {
	    	//var startTime1 = sap.ui.getCore().byId("demo1");
	    	//var endTime1 = sap.ui.getCore().byId("demo2");
	    	var startTime1 = maintenanceStartTimeTF.getValue();
	    	var endTime1 = maintenanceEndTimeTF.getValue();
	    	if(verifyInputField() ){ 
	    	var equipmentId = 	oSearch.getValue();
	    	var eMLName = equipmentNameCombo.getValue();
	    	var reasonCodeName = reasonCodeCombo.getValue();
	    	  var startTime = maintenanceStartTimeTF.getValue().substring(0,10);
	    	  console.log("startTime"+startTime);
	    	  var endTime = maintenanceEndTimeTF.getValue().substring(0,10);
	    	  console.log("endTime"+endTime);
	    	
	    	  var date1 = new Date(startTime);
	    	  var date2 = new Date(endTime);
	    	  console.log("diffence date--",(date2-date1));
	    	  var timeDiff = Math.abs(date2.getTime() - date1.getTime());
	    	  var diffDays = Math.ceil(timeDiff / (1000 * 3600 * 24 * 31)); 
	    	 // alert(diffDays);
	    	  console.log("diffDays---",diffDays);
	        
	    	  var startDateTime = maintenanceStartTimeTF.getValue().substring(10,18);
	    	  var endDateTime = maintenanceEndTimeTF.getValue().substring(10,18);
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
			
				
				 data.EquipmentObj = eMLName;
				 data.EquipmentId=  equipmentIdTF.getValue();
				 data.EquipmentActivity = activityCombo.getValue();
				 data.BomName =  productDropdownBox.getValue();
		         data.ReasonCodeObj = reasonCodeName;
		         data.Status = statusDropdownBox.getValue();
		         data.MaintenanceStartTime = startTime1;
		         data.MaintenanceEndTime = endTime1;
		         data.Duration = difference.toString();
		         data.Calibrated = calibrationCB.getChecked().toString();
		         data.Comments =   commentArea.getValue();
		         data.EquipmentCheckedBy = managerCB.getValue();
		         data.ApplicationUserObj = sessionUserId;
		         console.log("data",data);
				createJSONData.EntityName = "EquipmentMaintenanceLog";
				createJSONData.SessionUser = sessionUserId;
				createJSONData.JSONEntityData = data;
				createJSONData.KeyData = {
						EquipmentLogId : equipmentId
						
					
				};
					
			 $
				.ajax({
					type : "POST",
					url : "/AtachiNGIMES/xsds/shopfloor/CreateEquipmentMaintenanceLog.xsjs",
					contentType : "application/json",
					data : JSON
							.stringify(createJSONData),
					dataType : "json",
	
					beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(response) {
						console.log("Result==>",
								response);
						oSearch.setEditable(true);
						ServerResponse.setText("Equipment Maintenance Log Created.");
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
	      
		 
		    
		    
		    
		    
		    /////////////////////////////////////////////////// DCS /////////////////////////////////////////////////////////////
		    dcsEquipmentNameCombo.attachChange(function(){
		    	eDcsDataTable.unbindColumns();
		    	getdcs();
		    	
		    });
		 
		 var dcsNameLabel = new sap.ui.commons.Label({
		      
		      text: "Dcs Name:"
		    });
		    
		    dcsNameCombo = new sap.ui.commons.DropdownBox({  });
		    
		    dcsNameCombo.attachChange(function() {
				//dcsName = dcsNameCombo.getValue();
				//console.log("dcsName..",dcsName);
				initializeGrid();
				serverResponse.setText("");
			});
		 
		   // this function is use to call DCS name with respect of Equipment Name.
		    function getdcs(){ 
		    	var equipmentName = dcsEquipmentNameCombo.getValue(); 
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
	
						beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(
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
		    // Dcs table declaration.
		    eDcsDataTable = sap.ui.getCore().byId("eDcsDataTable");
			if (eDcsDataTable === undefined)
				eDcsDataTable = new sap.ui.table.DataTable(
						"eDcsDataTable",
	
						{
							width : '600px',
							visibleRowCount : 10,
							selectionMode : sap.ui.table.SelectionMode.Single,title: "DCS Data",
							
							editable : true,
						});
		    
		
		    // Creating Dialog Box for DCS.				
			var dcsDialogBox = new sap.ui.commons.Dialog();
			dcsDialogBox.setKeepInWindow(true);
			dcsDialogBox.setTitle("Insert DCS Items");
			dcsDialogBox.setWidth("450px");
			dcsDialogBox.setHeight("250px");
			function closeDialog(oControlEvent) {
	
				oControlEvent.getSource().getParent().close();
			}
			//dcsDialogBox.setAutoClose(false);
	
			var buttonClose = new sap.ui.commons.Button({
				text : "Close",
				style : sap.ui.commons.ButtonStyle.Accept,
				press : closeDialog
			});
			dcsDialogBox.addButton(buttonClose);
	
			
			// creating layout for DCS attribute.
			
			var dcsItemLayout = new sap.ui.commons.layout.MatrixLayout(
					{
						width : '400px',
						columns : 3,
						widths : [ '200px', '140px', '60px' ]
	
					});
			dcsDialogBox.addContent(dcsItemLayout);
			dcsDialogBox.addContent("","",buttonClose);
			dcsDialogBox.addContent(ServerResponse);
		 	
		  
		    dcsNameCombo.attachChange(function() {
				/*dcsName = dcsNameCombo.getValue();
				console.log("dcsName..",dcsName);*/
				initializeGrid();
				serverResponse.setText("");
			});
			dcsDataModel = new sap.ui.model.json.JSONModel();
			// this function is use to initialize DCS table with Dcs values.
			function initializeGrid() {
				//eDcsDataTable.setColumnHeaderVisible(true);
				var dcsName = dcsNameCombo.getValue();
				if (dcsName != null) {
	
					dcsName = dcsNameCombo.getValue();
					var viewData = {};
					viewData.EntityName = "DataCollectionSetAttribute";
					viewData.Condition = [ {
						ColumnName : "DcsName",
						Value : dcsName
					} ];
					viewData.Projection = {
						AttributeName : true,
						AttributeType : true,
						Length : true,
						Precision : true,
						LowerLimit : true,
						UpperLimit : true,
						DefaultValue : true
					};
					$
							.ajax({
								type : "POST",
								url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
	
								contentType : "application/json",
								data : JSON.stringify(viewData),
								dataType : "json",
	
								beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
	
									var dcsCols = data;
									if (data != null
											&& data.length > 0) {
	
										var firstColumn = [ {
											"AttributeName" : "SerialNumber",
											"ModifiedAttributeName" : "SerialNumber"
	
										} ];
										for (var index = 0; dcsCols.length > index; index++) {
											var currentRow = dcsCols[index];
											if (currentRow.AttributeName != null
													&& currentRow.LowerLimit != null
													&& currentRow.UpperLimit != null) {
												
												if(currentRow.AttributeType=="DecimalFloat")
													{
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
													}
												else
													{
													dcsCols[index].ModifiedAttributeName = currentRow.AttributeName
													+ "["
													+ currentRow.LowerLimit
													+ " - "
													+ currentRow.UpperLimit
													+ ","
													+ "Def:"
													+ currentRow.DefaultValue
													+ "]";
											firstColumn
													.push(dcsCols[index]);
													}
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
												dateAttributes[dateAttributes.length] = currentRow.AttributeName;
											}
										}
										dcsCols = firstColumn;
										runtimeDCS = dcsCols;
										console.log("dcsCols",
												dcsCols);
	
										var viewData = {};
										viewData.EntityName = dcsNameCombo.getValue();
										viewData.Cmd = "EQPGET";
										viewData.EquipmentName = dcsEquipmentNameCombo.getValue();
										//viewData.EquipmentLogId = oSearch.getValue();
										$
												.ajax({
													type : "POST",
													url : "/AtachiNGIMES/xsds/shopfloor/AddOrRemoveDCSDataService.xsjs",
	
													contentType : "application/json",
													data : JSON
															.stringify(viewData),
													dataType : "json",
	
													beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(
															data) {
														console
																.log("dcsVals"
																		+ JSON
																				.stringify(data)
																		+ data.length);
														for (var i = 0; i < data.length; i++) {
	
															for (key in data[i]) {
																var textValue = data[i][key];
	
																if (typeof textValue !== "object"
																		&& typeof textValue === "string"
																		&& textValue
																				.indexOf("/Date(") > -1) {
	
																	var startIndex = textValue
																			.indexOf("(");
																	var endIndex = textValue
																			.indexOf(")");
																	var tempValue = textValue
																			.substring(
																					startIndex + 1,
																					endIndex);
																	var tempDate = new Date(
																			parseInt(tempValue));
	
																	data[i][key] = tempDate
																			.toDateString();
																}
															}
														}
	
														dcsDataModel
																.setData({
																	dcsCols : dcsCols,
																	dcsRows : data
																});
	
														eDcsDataTable
																.setModel(dcsDataModel);
														if (dcsCols.length > 7)
															eDcsDataTable
																	.setWidth((dcsCols.length * 100)
																			+ "px");
														else
															eDcsDataTable
																	.setWidth((5 * 100)
																			+ "px");
	
														eDcsDataTable
																.bindAggregation(
																		"columns",
																		"/dcsCols",
																		function(
																				sId,
																				oContext) {
																			var textTF = new sap.ui.commons.TextField();
																			textTF
																					.setEditable(false);
																			return new sap.ui.table.Column(
																					sId,
																					{
																						label : "{ModifiedAttributeName}",
																						template : textTF
																								.bindValue(oContext
																										.getProperty("AttributeName")),
	
																					});
																		});
														eDcsDataTable
																.bindRows("/dcsRows");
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
													},
	
												});
									}else{
										console.log("empty table");
										eDcsDataTable.unbindColumns();
										serverResponse.setText("Table not Configured or created.");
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
								}
	
							});
	
				} else {
					console.log("Data not found!!!");
					
				}
			}
		 // this function is use to add data into Run Time DCS table.
			   var addDCSButton = new sap.ui.commons.Button({
	
					text : "Add",
					style : sap.ui.commons.ButtonStyle.Accept,
					press : function() {
						var dcsName = dcsNameCombo.getValue();
						if(dcsName !=""){
						
						ServerResponse.setText("");
						dcsItemLayout.removeAllRows();
						//console.log("runtimeDCS11", runtimeDCS);
						if (runtimeDCS != null) {
							
							for (var index = 0; index < runtimeDCS.length; index++) {
	
								if (runtimeDCS[index].AttributeName != null
										&& runtimeDCS[index].AttributeName != ""
										&& runtimeDCS[index].AttributeName != "SerialNumber") {
									
									
									
									
									
									var label = new sap.ui.commons.Label()
											.setText(runtimeDCS[index].ModifiedAttributeName);
									
									
									var attrNameString = runtimeDCS[index].AttributeName.replace(/\s+/g, '');
									
									var textTF = sap.ui
											.getCore()
											.byId(
													attrNameString);
	
									if (textTF == undefined
											|| textTF == null) {
										if (runtimeDCS[index].AttributeType == "LocalDate") {
											textTF = new sap.ui.commons.DatePicker(
													attrNameString,
													{
														width : "10em",
														value : {
															path : "/dateValue",
															type : new sap.ui.model.type.Date(
																	{
																		pattern : "yyyy-MM-dd"
																	})
														}
													});
	
										} else {
											textTF = new sap.ui.commons.TextField(attrNameString);
	
										}
									}
	
									else {
										textTF.destroy();
										if (runtimeDCS[index].AttributeType == "LocalDate") {
											textTF = new sap.ui.commons.DatePicker(
													attrNameString,
													{
														width : "10em",
														value : {
															path : "/dateValue",
															type : new sap.ui.model.type.Date(
																	{
																		pattern : "yyyy-MM-dd"
																	})
														}
													});
	
										} else {
											textTF = new sap.ui.commons.TextField(
													attrNameString);
	
										}
									}
									textTF.setValue(runtimeDCS[index].DefaultValue);
									dcsItemLayout.createRow(
											label, textTF);
									console
											.log(
													"New row created with ",
													attrNameString);
	
								}
	
							}
							
						
							// this button is use to save runtime dcs attribute data.
							var saveDCSDataButton = new sap.ui.commons.Button(
									{
										text : "Save",
										style : sap.ui.commons.ButtonStyle.Accept,
										press : function() {
											//ServerResponse.setText("Saving data inprograss...");
											var saveFlag = true;
											console
													.log(
															"runtimeDCS",
															runtimeDCS);
											try {
												if (runtimeDCS != null) {
													var dcsData = {};
													for (var index = 0; index < runtimeDCS.length; index++) {
														console
																.log("index DCS="
																		+ index);
														var cureentDCSObj = runtimeDCS[index];
														var attributeNameId = cureentDCSObj.AttributeName.replace(/\s+/g, '');
														var attributeName = cureentDCSObj.AttributeName;
														
														var attributeType = cureentDCSObj.AttributeType;
														if (attributeName != null
																&& attributeName != ""
																&& attributeName != "SerialNumber") {
															
														var	textTF = sap.ui
																	.getCore()
																	.byId(
																			attributeNameId);
															ItemValue = textTF
																	.getValue();
															console.log("ItemValue",ItemValue);
															if(ItemValue != '' && ItemValue.charAt("0") != " " && (!ItemValue.match(ValidationRegex.ATA_205_FLOAT ))){
															if (ItemValue != null
																	&& ItemValue != "") {
																switch (attributeType) {
																case "String":
																	if (ItemValue.length <= cureentDCSObj.Length) {
																		dcsData[attributeName] = ItemValue;
																	} else {
																		textTF
																				.setValueState(sap.ui.core.ValueState.Error);
																		ServerResponse
																				.setText(cureentDCSObj.Length
																						+ " characters only allowed for "
																						+ attributeName);
																		saveFlag = false;
																	}
																	break;
																case "Integer":
																	var currentValue = parseInt(ItemValue);
																	var lowVal = cureentDCSObj.LowerLimit;
																	var upVal = cureentDCSObj.UpperLimit;
	
																	dcsData[attributeName] = parseInt(ItemValue);
	
																	if (currentValue >= lowVal
																			&& currentValue <= upVal) {
																		textTF
																				.setValueState(sap.ui.core.ValueState.OK);
	
																	} else {
																		if(ItemValue != '' && ItemValue.charAt("0") != " " && (!ItemValue.match(ValidationRegex.ATA_205_FLOAT ))){
																		checkAndCreateNCRLog(
																				dcsName,
																				attributeName,
																				currentValue,
																				lowVal,
																				upVal);
	
																	}}
																	break;
																case "Boolean":
																	dcsData[attributeName] = ItemValue;
																	break;
	
																case "DecimalFloat":
	
																	var currentValue = parseFloat(ItemValue);
																	var lowVal = cureentDCSObj.LowerLimit;
																	var upVal = cureentDCSObj.UpperLimit;
	
																	dcsData[attributeName] = parseInt(ItemValue);
	
																	if (currentValue >= cureentDCSObj.LowerLimit
																			&& currentValue <= cureentDCSObj.UpperLimit) {
																		textTF
																				.setValueState(sap.ui.core.ValueState.OK);
	
																	} else {
																		if(ItemValue != '' && ItemValue.charAt("0") != " " && (!ItemValue.match(ValidationRegex.ATA_205_FLOAT ))){
																		checkAndCreateNCRLog(
																				dcsName,
																				attributeName,
																				currentValue,
																				lowVal,
																				upVal);
																	}}
																	break;
																case "LocalDate":
	
																	dcsData[attributeName] = new Date(
																			ItemValue);
																	break;
	
																default:
																	console
																			.log("Problem in the dataType= "
																					+ attributeType
																					+ " and its name = "
																					+ attributeName);
	
																}
															}
															}else{
																ServerResponse.setText("Please Correct input Fields");
															}
																
														}
	
													}
													if (saveFlag) {
														console.log("dcsData--",dcsData);
														console.log("ItemValue??",ItemValue);
														if(ItemValue != '' && ItemValue.charAt("0") != " " && (!ItemValue.match(ValidationRegex.ATA_205_FLOAT )))
														{
														//dcsData.EquipmentName = dcsEquipmentNameCombo.getValue();
													
	
														var viewData = {};
														viewData.EntityName = dcsName;
														viewData.Cmd = "EQPADD";
														viewData.EquipmentName = dcsEquipmentNameCombo.getValue();
														viewData.OperationName = SHOPFLOOR_OPERATION_NAME;
														viewData.EquipmentLogId = oSearch.getValue();
														viewData.JSONData = dcsData;
														$
																.ajax({
																	type : "POST",
																	url : "/AtachiNGIMES/xsds/designer/AddOrRemoveDCSDataService.xsjs",
	
																	contentType : "application/json",
																	data : JSON
																			.stringify(viewData),
																	dataType : "json",
	
																	beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(
																			data) {
																		console
																				.log(
																						"result..",
																						data);
																		ServerResponse
																				.setText(data);
																		initializeGrid();
	
																	}
																});
													}else{
														ServerResponse.setText("Please Correct input Fields");
													}
	
													}
												}
											} catch (exception) {
												ServerResponse
														.setText("Error:"
																+ exception.message);
											}
	
										}
	
									});
							dcsItemLayout
									.createRow(saveDCSDataButton);
							var dcsMLC = new sap.ui.commons.layout.MatrixLayoutCell();
							dcsMLC.setColSpan(3);
							dcsMLC
									.addContent(ServerResponse);
							dcsItemLayout.createRow(dcsMLC);
	
						}
									
						dcsDialogBox.open();	
					}else{
						serverResponse.setText("Please Select DCS Name.");
						eDcsDataTable.unbindColumns();
					}
				}
			    });
			
			
		 // this function is use select Dcs table row data.	
			eDcsDataTable.attachRowSelect(function(event) {
				var selectedRowIndex = event
						.getParameter("rowContext");
				serialNumberValue = dcsDataModel.getProperty(
						"SerialNumber", selectedRowIndex);
				console.log('Serial Number value-'
						+ serialNumberValue);
	
			});
			// this function is use to Remove Dcs table data.
		    var removeDCSButton = new sap.ui.commons.Button(
					{
						text : "Remove",
						style : sap.ui.commons.ButtonStyle.Accept,
						press : function() {
	
							var viewData = {};
							viewData.EntityName = dcsName;
	
							viewData.SerialNumber = serialNumberValue;
							viewData.Cmd = "REMOVE";
	
							$
									.ajax({
										type : "POST",
										url : "/AtachiNGIMES/xsds/designer/AddOrRemoveDCSDataService.xsjs",
	
										contentType : "application/json",
										data : JSON
												.stringify(viewData),
										dataType : "json",
	
										beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
											console
													.log(
															"Deleted value..",
															data);
											initializeGrid();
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
					});
	
		
		
		
		
		//================================CHECK LIST ===========================================================
		
		
		    
		    
		    
		    
		  var checkListArray = [];
		
		  var checkListEqp = new sap.ui.commons.Label(
	              {text: "Equipment Name :"});
		  
		  checkListEqip.attachChange(function(){
		    	
		    	getCheckListData();
		    	
		    });
		
		 function getCheckListData() {
                   
				  
				  
			console.log("ffdsfdfsd");
	           
	           var equipmentName = checkListEqip.getValue(); 
	           checkListItemNameCombo.removeAllItems();
	           checkListDataItemLayout.removeAllRows();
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
	
						beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(
								datavalue) {
	
							var results = datavalue;
	
							if (results != null
									&& results.length > 0) {
								checkListItemNameCombo.removeAllItems();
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
												checkListItemNameCombo
														.addItem(new sap.ui.core.ListItem(
																{
																	text : configDCSStringArray[indexDCS]
																}));
											
										}
										try
										{
											checkListItemNameCombo.fireChange();	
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
			  
		 
		
		 
		
	      checkListComboTemplate = new sap.ui.core.ListItem({text: "{CheckListName}"});
	      var checkListItemNameLabel = new sap.ui.commons.Label({text: "Select CheckList:"});
	      
	      var SP_CheckListModel = new sap.ui.model.json.JSONModel();
	      var checkBoxListArray = [];
	      var checkListItemsList = null;
	      var checkListevents = false;
	      
	      var checkListDataItemLayout = new sap.ui.commons.layout.MatrixLayout(
	              {layoutFixed: true, width: '1200px', columns: 2,
	                widths: ['600px', '600px']});
	      
	      
	      
	      
	    
	      var checkListItemNameCombo = new sap.ui.commons.DropdownBox(
	              {
	                tooltip: "CheckList Name",
	                editable: true,
	                change: function() {
	                serverResponse.setText("");
                    checkListArray = [];
                    checkBoxListArray = [];
	                  var checkListName = this.getValue();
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
          					beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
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

                          					beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(data) {
                                        
                                                          var checkListDataList = data;
                                                          console.log('checkListDataList-',checkListDataList);
                                                          checkListDataItemLayout.removeAllRows();
                                                          if (checkListItemsList != null) {
                                                            var flag = false;
                                                            for (var index = 0; index < checkListItemsList.length; index++) {
                                                              flag = false;
                                                              if (checkListDataList != null) {
                                                                for (var indexInner = 0; indexInner < checkListDataList.length; indexInner++) {
                                                                  if (checkListItemsList[index].CheckListItemName == checkListDataList[indexInner].CheckListItemName) 
                                                                  {
                                                                    var checkBox = new sap.ui.commons.CheckBox(
                                                                            {
                                                                              text: checkListDataList[indexInner].CheckListItemName,
                                                                              checked: stringToBoolean(checkListDataList[indexInner].CheckListItemValue),
                                                                              change: CheckboxClick});
                                                                    checkListDataItemLayout.createRow(checkBox);
                                                                    checkBoxListArray[checkBoxListArray.length] = checkBox;
                                                                    flag = true;
                                                                  }

                                                                }
                                                              }
                                                              if (!flag) {
                                                                var checkBox = new sap.ui.commons.CheckBox(
                                                                        {
                                                                          text: checkListItemsList[index].CheckListItemName,
                                                                          change: CheckboxClick});
                                                                checkListDataItemLayout.createRow(checkBox);
                                                                checkBoxListArray[checkBoxListArray.length] = checkBox;
                                                              }
                                                            }

                                                          }

                                                        },error : function(response) {
                                							console.log("Request Failed==>",response);
                              							if (response.responseText.indexOf('<html>') == -1)
                              								serverResponse.setText(JSON.stringify(response.responseText));
                              							else
                              								serverResponse.setText("Invalid Service Name");
                              						}

                                      });

                    },error : function(response) {
						console.log(
								"Request Failed==>",
								response);
						if (response.responseText
								.indexOf('<html>') == -1)
							serverResponse
									.setText(JSON
											.stringify(response.responseText));
						else
							serverResponse
									.setText("Invalid Service Name");
					}
          				});
                  		
                  		
                    }
	              });
		
		
		
		
	      function CheckboxClick(event) {
	          var data = {};
	          checkListevents = true;
	          var attrName = event.getSource().getText();
	          var value = event.getSource().getChecked();
	          data.KeyValue = attrName;
	          data.Value = value;
	          checkListArray[checkListArray.length] = data;   
	                        
	          console.log('checkListArray--', checkListArray);
	        }
		
		function verifycheckListField(){
			
			var checkListName = checkListItemNameCombo.getValue();
			if(checkListName ==""){
				
				serverResponse.setText("Please Select Check List");
				
				return false;
			}
			
			return true;
			
		}
		
	      var flag = true;
	      var saveButton = new sap.ui.commons.Button(
	              {
	                
	                text: "Save",
	                style: sap.ui.commons.ButtonStyle.Accept,
	                press: function() 
	                {
	                	serverResponse.setText("");
	              	  if (verifycheckListField()){
	              		 
	                      console.log('checkListArray12--',checkListArray);
	                             			  
	                    	var dataArray=[];
	  						
	  						//data.EquipmentLogId = oSearch.getValue();
	  						
	  						for (var index = 0; index < checkListArray.length; index++) {
	  							console.log('save button clicked',index);
	  							var data = {};
	  							var createJSONData={};
		  						
	  							//var str = checkListArray[index].KeyValue;
	  							//console.log('str..',str);
	  							data.EntityName = "EQPCheckListData";
	  							data.CheckListName      = checkListItemNameCombo.getValue();
	  							data.CheckListItemName  = checkListArray[index].KeyValue;;
	  							data.CheckListItemValue = checkListArray[index].Value.toString();
	  							
	  							data.ContextId			= CONTEXT_OBJECT.ContextId;
	  							data.EquipmentLogId     = oSearch.getValue();
	  							data.EquipmentName    = checkListEqip.getValue();
	  							data.UserId             = sessionUserId;
	  							createJSONData.EntityName = checkListItemNameCombo.getValue();
	  							createJSONData.KeyData = {
	  									 CheckListName : checkListItemNameCombo.getValue(),
	  									 EquipmentName : checkListEqip.getValue(),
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
	        						beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(response) 
	        						{
	        								
	        									 serverResponse.setText(response);
	        									 if(response == "No Changes to Modifiy. "){
	        									 checkListArray= [];
	        									 }
	        							
	        						},
	        						error : function(response) 
	        						{
	        							console.log("Request Failed==>",response);
	        							if (response.responseText.indexOf('<html>') == -1)
	        								serverResponse.setText(JSON.stringify(response.responseText));
	        							else
	        								serverResponse.setText("Invalid Service Name");
	        							
	        						},
	        			  });
	               
	              //    serverResponse.setText("Check List Items Saved.");
	              	  }
	                }
	            	        
	              });
		
		
		
	      var cleanButton = new sap.ui.commons.Button(
	              {
	                
	                text: "Clear Check List",
	                style: sap.ui.commons.ButtonStyle.Accept,
	                press: function() {
	              	checkListevents = false;
	                  serverResponse.setText("");
	                  checkListArray = [];
	                  for (var index = 0; index < checkBoxListArray.length; index++) {
	                   if(checkBoxListArray[index].getChecked())
	                     {
	                    checkBoxListArray[index].setChecked(false);
	                    checkBoxListArray[index].fireChange();
	                     }
	                  }
	                  serverResponse.setText("All the check boxes unchecked.");
	                }
	
	              });
	
		
		
		
		
		
		
		
		
		
		
		
		// creating layout for equipment log.
	    var layoutEquipment = new sap.ui.commons.layout.MatrixLayout(
	        {
	          layoutFixed : true,
	          width : '1370px',
	          columns : 6,
	          widths : [ '200px', '155px', '50px',
	              '150px', '155px','50px']
	        }); 
	   
		var fromTitleTV = new sap.ui.commons.TextView({
			text : "Equipment Maintenance DCS Area:"
		});
		var toTitleTV = new sap.ui.commons.TextView({
			text : "Equipment Maintenance Log Area:"
		});
	    
		var fromTitleMLC = new sap.ui.commons.layout.MatrixLayoutCell();
		fromTitleMLC.setColSpan(3);
		fromTitleMLC.addContent(fromTitleTV);
		
		 var toTitleMLC = new sap.ui.commons.layout.MatrixLayoutCell();
			toTitleMLC.setColSpan(3);
			
			toTitleMLC.addContent(toTitleTV);
			
		
		layoutEquipment.createRow( equipmentlogNumberLabel ,equipmentlogNumber,"" ,equipmentlogIDLabel ,oSearch);
		
		layoutEquipment.createRow(selectionLabel,activityCombo,"",equipmentIdLabel,equipmentIdTF);
		layoutEquipment.createRow("","");
		
		
		
		layoutEquipment.createRow(equipmentNameLabel, equipmentNameCombo,"",reasonCodeLabel, reasonCodeCombo);
		layoutEquipment.createRow(equipmentNameLabel, equipmentNameCombo,"",productLabel,productDropdownBox);
	    layoutEquipment.createRow(reasonCodeLabel, reasonCodeCombo,"" , statusLabel, statusDropdownBox );
		layoutEquipment.createRow(calibrationLable,calibrationCB);
	   
	    layoutEquipment.createRow(maintenanceStartTimeLabel, maintenanceStartTimeTF,stime,maintenanceEndTimeLabel, maintenanceEndTimeTF,etime); 
	      
	   
	    layoutEquipment.createRow(commentLabel,commentArea,"",ManagerLable,managerCB);
	    
	    layoutEquipment.createRow(createEquipmentLogButton);
	    
	    serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
	    serverResponseMLC.setColSpan(2);
	    
	    serverResponseMLC.addContent(ServerResponse);
	 
	    dcsserverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
	    dcsserverResponseMLC.setColSpan(2);
	    
	    dcsserverResponseMLC.addContent(serverResponse);
	 
	    layoutEquipment.createRow(serverResponseMLC);
	    
	    dcsStatusCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
	    dcsStatusCellMLC.setColSpan(5);
	    dcsStatusCellMLC.addContent(eDcsDataTable); 
	    
	    equipmentStatusCellMLC = new sap.ui.commons.layout.MatrixLayoutCell();
	    equipmentStatusCellMLC.setColSpan(9);
	    equipmentStatusCellMLC.addContent(equipmentLogTable); 
	    
	    
	    layoutEquipment.createRow(equipmentStatusCellMLC);
	    
	    
	    var checklistTitleTV = new sap.ui.commons.TextView({
			text : "Equipment Maintenance Check List Area:"
		});
	    var checklistTitleMLC = new sap.ui.commons.layout.MatrixLayoutCell();
	    checklistTitleMLC.setColSpan(3);
		
	    checklistTitleMLC.addContent(checklistTitleTV);
	 
	    var serverResponseMLC = new sap.ui.commons.layout.MatrixLayoutCell();
	    serverResponseMLC.setColSpan(8);
	
	    serverResponseMLC.addContent(checkListDataItemLayout);
	
	 
	    layoutEquipment.createRow(serverResponseMLC);
	
	   
	    return layoutEquipment;
	    
	 
	  }
	  
	  
	});
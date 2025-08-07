
sap.ui.jsview("com.atachi.base.shopfloor.EquipmentDefectsLogDetails", {
	getControllerName : function() 
	{
		return "com.atachi.base.shopfloor.EquipmentDefectsLogDetails";
	},
	createContent : function(oController) 
	{
		
		var layoutUnit = new sap.ui.commons.layout.MatrixLayout({
			layoutFixed : true,
			width : '1220px',
			columns : 1,
			widths : [ '1220px']});
		
		layoutUnit.removeAllRows();
		
		
		var secEquipmentLayout = [];
		var secEquipmentPanel = [];
		var secEquipmentCell = [];
		
		
		console.log('Screen: EquipmentDefectsLogDetails');
		var serverResponse = new sap.ui.commons.TextView({
			
			design : sap.ui.commons.TextViewDesign.H5
		});
		
		serverResponse.setText("Please Configure Buttons from Configuration Operation.");
		
		// Kishore Changes Start
		var reasonCDGrparr=null;
		//Tables, Layout, Panels and Cells  Start
		var equipmentDefectsTable = new sap.ui.table.DataTable(
		{   
			width : '1050px',
			visibleRowCount : 10,
			selectionMode : sap.ui.table.SelectionMode.Single
		});
		var equipmentDefectsModel = new sap.ui.model.json.JSONModel();
		var equipmentDefectsCols ={"colls" : [ 
			{
				"ColumnName" : "Equipment Name",
				"BindingAttribute" : "EquipmentName"
			}, {
				"ColumnName" : "ReasonCode Name",
				"BindingAttribute" : "ReasonCodeName"
			},{
				"ColumnName" : "ReasonCode Description",
				"BindingAttribute" : "ReasonCodeDesc"
			}, {
				"ColumnName" : "ReasonCode Count",
				"BindingAttribute" : "RCCNT"
			}, {
				"ColumnName" : "Employee Name",
				"BindingAttribute" : "ApplicationUserID"
			}
			]
		};
		
		var equipmentLayout = new sap.ui.commons.layout.MatrixLayout({
			layoutFixed : true,
			width : '1050px',
			columns : 8,
			widths : [ '180px', '180px', '180px', '180px','180px', '100px','100px','100px']
		});
		
		var equipmentPanel = new sap.ui.commons.Panel({
			width: "1050px"
		});
								
		
		
		
		
		
		
		
		var equipmentCell = new sap.ui.commons.layout.MatrixLayoutCell();
		equipmentCell.setColSpan(10);
		equipmentCell.addContent(equipmentPanel);
		
		
		
		
		
		var reasonCodeLayout = new sap.ui.commons.layout.MatrixLayout({
			layoutFixed : true,
			width : '1050px',
			columns : 8,
			widths : [ '180px', '180px', '180px', '180px','180px', '100px','100px','100px']
		});
		
		var reasonCodePanel = new sap.ui.commons.Panel({
			width: "1050px"
		});
		
		
		
		var equipmentDefectsLayout = new sap.ui.commons.layout.MatrixLayout({
			layoutFixed : true,
			width : '1050px',
			columns : 8,
			widths : [ '180px', '160px', '120px', '130px','120px', '120px','80px','100px']
		});
		
		var equipmentDefectsPanel = new sap.ui.commons.Panel({
			width: "1050px"
		});
		
		
		
		//Layout, Panels and Cells  end
		//Buttons or vars start 
		
		var selectedEquipment=null;
		var selectedReasonCode=null;
		var selectedReasonCodeDesc=null;
		var equipmentButton= null;
		equipmentButton = [];
		
		var reasonCodeButton= null;
		reasonCodeButton=[];
		
		var saveButton = new sap.ui.commons.Button({
			text : "Save",
			style : sap.ui.commons.ButtonStyle.Accept,
			press : function(){
				
				insertEquipmentReasonCode(selectedEquipment,selectedReasonCode,selectedReasonCodeDesc);
				console.log('selectedEquipment--', selectedEquipment);
				console.log('selectedReasonCode--', selectedReasonCode);
				reasonCodeGroupBy();
				cancelButton.setEnabled(false);
		        for(var t=0;t<equipmentButton.length;t++){
		        	equipmentButton[t].setEnabled(true)		        
		        }
		        for(var t=0;t<reasonCodeButton.length;t++){
		        	reasonCodeButton[t].setEnabled(true)		        
		        }
		        
		        var aUrl1 = 'https://servicesb58cb6644.us1.hana.ondemand.com/NGIMES/sendemail?';
		    	
		    	aUrl1=aUrl1+"flag="+"post";
		    	aUrl1=aUrl1+"&body="+"Equipment Defect Created";
		    	aUrl1=aUrl1+"&subject="+"Equipment Defect Created";
		    	aUrl1=aUrl1+"&toAddresList="+"kishore@atachisystems.com";
		    	aUrl1=aUrl1+"&fromAddress="+"ngimes@atachisystems.com";
		        console.log("passing params as data::"+aUrl1);
		        $.ajax({
		            url : aUrl1,
		            method : 'POST',
		            success : function(myTxt) {
		          	//alert(myTxt);
		          	  console.log(myTxt);
		          	  if(myTxt=="Email Sent"){
		          		  //alert("Email Sent success");
		          	  }
		            },
		          	      
		            error : function(jqXHR, textStatus, errorThrown) {
		                  if (jqXHR.responseText == undefined) {
		                  	console.log('undefined value from server');
		                  } else {
		                  	console.log(jqXHR.responseText);
		                  }
		            }
		      })
		        
			}
		});
		
		var cancelButton = new sap.ui.commons.Button({
			text : "Cancel",
			style : sap.ui.commons.ButtonStyle.Accept,
			enabled: false,
			press : function(){
				
				for(var t=0;t<equipmentButton.length;t++){
					equipmentButton[t].setEnabled(true);
		        }
		        for(var t=0;t<reasonCodeButton.length;t++){
		        	reasonCodeButton[t].setEnabled(true);
		        }
			}
		});
		//Buttons or vars end
		
		//Functions start
		reasonCodeGroupBy();
		getEquipmentname();
		getSectionEquipmentname();
	    function getEquipmentname(){ 
	    	
	    	var viewData = {};
			viewData.EntityName = "Equipment";
			viewData.Condition = [{ColumnName : "Category.EquipmentCategoryName",Value : "PRODUCTION"}]
			viewData.Projection = {EquipmentName:true,EquipmentId:true};
			viewData.schemaName = schemaPackName;
    	    viewData.cdsName = cdsName;
			//equipmentNameModel = new sap.ui.model.json.JSONModel();
			$.ajax({
				type : "POST",
				url : "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",

				contentType : "application/json",
				data : JSON.stringify(viewData),
				dataType : "json",
				async:false,
				beforeSend : function(data) {
					sap.ui.core.BusyIndicator.show(0);
					},
					complete : function(data) {
						sap.ui.core.BusyIndicator.hide();
					},
					success : function(data) {
						console.log('equipmentButton.length: ',equipmentButton.length);
						if(equipmentButton.length>0){
							
							console.log('Restting equip arry11');
							equipmentButton= null;
							equipmentButton= [];
							equipmentButton.length= 0;
								
						}
											
						for(var i=0; i<data.length;i++){
							if(i == 0){
								console.log('Restting equip arry 1234');
								equipmentButton= null;
								equipmentButton= [];
								equipmentButton.length= 0;
							}
							console.log("Equipments: "+data[i].EquipmentName);
							
							equipmentButton[i] = new sap.ui.commons.Button({
								text: data[i].EquipmentName,
								width: "150px",
							    height: "50px",
								//checked: stringToBoolean("1")
								press: selectedEquipmentName
							  });
							
							
							
						}
						if(equipmentButton.length>0){
							
							console.log('Inside row create');
							var equipLength=equipmentButton.length;
							
							console.log('equipLength',equipLength);
							var lengthvar = equipLength/5;
							
							console.log('lengthvar',lengthvar);
							//var isff =isFloat(lengthvar);
							
							lengthvar =parseInt(lengthvar);
							
							console.log('afteeer lengthvar',lengthvar);
							
							for(var j=0; j<equipmentButton.length;j++){
								equipmentLayout.createRow(equipmentButton[j],equipmentButton[j+1],equipmentButton[j+2],equipmentButton[j+3],equipmentButton[j+4]);
								
								j=j+4;
							}
						}
						//equipmentLayout.createRow(equipmentButton[i]);
						/*if(data.length>5){
							equipmentLayout.createRow(equipmentButton[i]);
						}*/
						//getReasonCodename();
						
						},
				error : function(response) {
					console.log("Request Failed==>",response);
					if (response.responseText.indexOf('<html>') == -1)
						ServerResponse.setText(JSON.stringify(response.responseText));
					else
						ServerResponse.setText("Invalid Service Name");
				},

			});
	    }
	    
	    function getSectionEquipmentname(){ 
	    	
	    	var viewData = {};
			viewData.EntityName = "Equipment";
			viewData.Condition = [{ColumnName : "Category.EquipmentCategoryName",Value : "PRODUCTION"}]
			viewData.Projection = {EquipmentName:true,EquipmentId:true};
			
			// Section Chanes - start
			
			
			
			/*for(var secCnt=0;secCnt < 2;secCnt++){
				
				
				
			}*/
			
			// Section Chanes - end
			
			//equipmentNameModel = new sap.ui.model.json.JSONModel();
			viewData.schemaName = schemaPackName;
    	    viewData.cdsName = cdsName;
			$.ajax({
				type : "POST",
				url : "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",

				contentType : "application/json",
				data : JSON.stringify(viewData),
				dataType : "json",
				async:false,
				beforeSend : function(data) {
					sap.ui.core.BusyIndicator.show(0);
					},
					complete : function(data) {
						sap.ui.core.BusyIndicator.hide();
					},
					success : function(data) {
						console.log('equipmentButton.length: ',equipmentButton.length);
						if(equipmentButton.length>0){
							
							console.log('Restting equip arry11');
							equipmentButton= null;
							equipmentButton= [];
							equipmentButton.length= 0;
								
						}
											
						for(var i=0; i<data.length;i++){
							if(i == 0){
								console.log('Restting equip arry 1234');
								equipmentButton= null;
								equipmentButton= [];
								equipmentButton.length= 0;
							}
							console.log("Equipments: "+data[i].EquipmentName);
							
							equipmentButton[i] = new sap.ui.commons.Button({
								text: data[i].EquipmentName,
								width: "150px",
							    height: "50px",
								//checked: stringToBoolean("1")
								press: selectedEquipmentName
							  });
							
							
							
						}
						if(equipmentButton.length>0){
							
							console.log('Inside row create');
							var equipLength=equipmentButton.length;
							
							console.log('equipLength',equipLength);
							var lengthvar = equipLength/5;
							
							console.log('lengthvar',lengthvar);
							//var isff =isFloat(lengthvar);
							
							lengthvar =parseInt(lengthvar);
							
							console.log('afteeer lengthvar',lengthvar);
							
							var secCnt=0;
							var secPanlCnt = 1;
							for(var j=0; j<equipmentButton.length;j++){
								
								secEquipmentLayout[secCnt] = new sap.ui.commons.layout.MatrixLayout({
									layoutFixed : true,
									width : '400px',
									columns : 2,
									widths : [ '180px', '180px']
								});
								
								secEquipmentLayout[secCnt].createRow(equipmentButton[j],equipmentButton[j+1]);
								secEquipmentLayout[secCnt].createRow(equipmentButton[j+2],equipmentButton[j+3]);
								
								
								
								secEquipmentPanel[secCnt] = new sap.ui.commons.Panel({
									width: "400px"
								});
								
								secEquipmentPanel[secCnt].setTitle(new sap.ui.core.Title({text : "Section "+secPanlCnt}));
								secEquipmentPanel[secCnt].removeAllContent();
								secEquipmentPanel[secCnt].addContent(secEquipmentLayout[secCnt]);
								
								/*secEquipmentCell[j] = new sap.ui.commons.layout.MatrixLayoutCell();
								secEquipmentCell[j].setColSpan(10);
								secEquipmentCell[j].addContent(secEquipmentPanel[secCnt]);*/
								
								j=j+3;
								
								secCnt++;
								secPanlCnt++;
								
								
							};
							
							
						}
						},
				error : function(response) {
					console.log("Request Failed==>",response);
					if (response.responseText.indexOf('<html>') == -1)
						ServerResponse.setText(JSON.stringify(response.responseText));
					else
						ServerResponse.setText("Invalid Service Name");
				},

			});
	    }
		
	    // Reason Codes function - start
	    function getReasonCodename(){ 
	    	
	    	//alert('In Reason Codes');
	    	var viewData = {};
			viewData.EntityName = "ReasonCodes";
			viewData.Condition = [{ColumnName : "Category",Value : "EQUIPMENT MAINTENANCE"}]
			viewData.Projection = {ReasonCodesName:true,ReasonCodesDescription:true};
			viewData.schemaName = schemaPackName;
    	    viewData.cdsName = cdsName;
			$.ajax({
				type : "POST",
				url : "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",

				contentType : "application/json",
				data : JSON.stringify(viewData),
				dataType : "json",
				async:false,
				beforeSend : function(data) {
					sap.ui.core.BusyIndicator.show(0);
				},
				complete : function(data) {
						sap.ui.core.BusyIndicator.hide();
				},
				success : function(reasonCodearr) {
					console.log('reasonCodeButton.length: ',reasonCodeButton.length);
					if(reasonCodeButton.length > 0){
						console.log('Restting reasonCodeButton arry');
						reasonCodeButton = null;
						reasonCodeButton = [];
						reasonCodeButton.length= 0;
							
					}
					//reasonCodePanel.setTitle(new sap.ui.core.Title({text : "Reason Codes"}));						
					//reasonCodePanel.removeAllContent();
					reasonCodeLayout.removeAllRows();
					//reasonCodePanel.addContent(reasonCodeLayout);
					
					for(var i=0; i<reasonCodearr.length;i++){
						
						console.log("reasonCDGrparr.length : ",reasonCDGrparr.length);
						
						console.log("reasonCodearr.length : ",reasonCodearr.length);
								
						console.log("i val in : ",i);
						var temp=true;
						if(reasonCDGrparr.length>0){
							for(var reasnCnt=0; reasnCnt<reasonCDGrparr.length;reasnCnt++){
								
								if(reasonCodearr[i].ReasonCodesName == reasonCDGrparr[reasnCnt].ReasonCodeName){
									
									console.log("Reason Code names in for if : "+reasonCodearr[i].ReasonCodesName);
									
									console.log("reasonCDGrparr name: "+reasonCDGrparr[reasnCnt].ReasonCodeName);
									console.log("reasonCDGrparr count: "+reasonCDGrparr[reasnCnt].RCCNT);
									
									reasonCodeButton[i] = new sap.ui.commons.Button({
										text: reasonCDGrparr[reasnCnt].ReasonCodeDesc+'('+reasonCDGrparr[reasnCnt].ReasonCodeName+')'+'('+reasonCDGrparr[reasnCnt].RCCNT+')',
										width: "160px",
									    height: "50px",
										//checked: stringToBoolean("1")
										press: getReasonCode
									  });
									temp=false;
								}
								
							}
						}
						
						if(temp){
							console.log("Reason Codes names in for else : "+reasonCodearr[i].ReasonCodesName);
							reasonCodeButton[i] = new sap.ui.commons.Button({
								text: reasonCodearr[i].ReasonCodesDescription+'('+reasonCodearr[i].ReasonCodesName+')'+'(0)',
								width: "160px",
							    height: "50px",
								//checked: stringToBoolean("1")
								press: getReasonCode
							  });
						}

					}
					if(reasonCodeButton.length>0){
						
						console.log('Inside row create');
						var equipLength=reasonCodeButton.length;
						
						console.log('equipLength',equipLength);
						var lengthvar = equipLength/5;
						
						console.log('lengthvar',lengthvar);
						//var isff =isFloat(lengthvar);
						
						lengthvar =parseInt(lengthvar);
						
						console.log('afteeer lengthvar',lengthvar);
						
						for(var j=0; j<reasonCodeButton.length;j++){
							reasonCodeLayout.createRow(reasonCodeButton[j],reasonCodeButton[j+1],reasonCodeButton[j+2],reasonCodeButton[j+3],reasonCodeButton[j+4]);
							
							j=j+4;
						}
					}
					/*for(var i=0; i<reasonCodearr.length;i++){
							console.log("Reason Codes : "+reasonCodearr[i].ReasonCodesName);
							console.log("reasonCDGrparr rrr: "+reasonCDGrparr[i].ReasonCodeName);
							console.log("reasonCDGrparr eeww: "+reasonCDGrparr[i].RCCNT);
							reasonCodeButton[i] = new sap.ui.commons.Button({
								text: reasonCDGrparr[i].ReasonCodeName+'('+reasonCDGrparr[i].RCCNT+')',
								width: "100px",
							    height: "50px",
								//checked: stringToBoolean("1")
								press: getReasonCode
							  });
							
							reasonCodeLayout.createRow(reasonCodeButton[i]);
						}*/
					equipmenDefects();
				},
				error : function(response) {
					console.log("Request Failed==>",response);
					if (response.responseText.indexOf('<html>') == -1)
						ServerResponse.setText(JSON.stringify(response.responseText));
					else
						ServerResponse.setText("Invalid Service Name");
				},

			});
	    }
	    
	    // Reason codes function - end
	    // Equipment Wise Defects - start
	    
	    function equipmenDefects(){
	    	
			var removeDuplicateArray = [];
			var onChangeLoad = {};
			//onChangeLoad.EntityName = "EquipmentDefects";
			onChangeLoad.schemaName = schemaPackName;
			onChangeLoad.cdsName = cdsName;
			$.ajax({
				type : "POST",
				url : "/"+schemaPackName+"/xsds/shopfloor/SelectEquipmentData.xsjs",
				contentType : "application/json",
				data : JSON.stringify(onChangeLoad),
				dataType : "json",
				async:false,
				beforeSend : function(data) {
					sap.ui.core.BusyIndicator.show(0);
				},
				complete : function(data) {
					sap.ui.core.BusyIndicator.hide();
				},
				success : function(datavalue) {
					console.log("datavalue", datavalue);
					if(datavalue.length>0)
					{
						equipmentDefectsModel.setData({
						rows : datavalue,
						equipmentDefectsCols : equipmentDefectsCols
					});
					equipmentDefectsTable.setModel(equipmentDefectsModel);
					equipmentDefectsTable.bindAggregation("columns","/equipmentDefectsCols/colls",
									function(sId,oContext) {
										var textTV = new sap.ui.commons.TextView();
										var bindString = oContext.getProperty("BindingAttribute");
										return new sap.ui.table.Column(
												sId,
												{
													label : "{ColumnName}",
													template : textTV.bindText(bindString),
													sortProperty : bindString,
													filterProperty : bindString
												});
									});

					equipmentDefectsTable.bindRows("/rows");

				}else{
					equipmentDefectsTable.bindRows("");
					//stockMasterDataTable.bindRows("");
				}
					},error : function(response) {
							console.log("Request Failed==>",response);
						}
				});
		}
	    function reasonCodeGroupBy(){
	    	
			var removeDuplicateArray = [];
			var onChangeLoad = {};
			//onChangeLoad.EntityName = "EquipmentDefects";
			onChangeLoad.schemaName = schemaPackName;
			onChangeLoad.cdsName = cdsName;
			$.ajax({
				type : "POST",
				url : "/"+schemaPackName+"/xsds/shopfloor/ReasonCodeGroupBy.xsjs",
				contentType : "application/json",
				data : JSON.stringify(onChangeLoad),
				dataType : "json",
				async:false,
				beforeSend : function(data) {
					sap.ui.core.BusyIndicator.show(0);
				},
				complete : function(data) {
					sap.ui.core.BusyIndicator.hide();
				},
				success : function(datavalue) {
					console.log("reasonCodeGroupBy: ", datavalue);
					reasonCDGrparr =datavalue;
					/*if(datavalue.length>0)
					{
						equipmentDefectsModel.setData({
							rows : datavalue,
							equipmentDefectsCols : equipmentDefectsCols
						});
					}*/
					getReasonCodename();
				},error : function(response) {
						console.log("Request Failed==>",response);
				}
				});
		}
	    function selectedEquipmentName(event) {
	        var attrName = event.getSource().getText();
	        
	        selectedEquipment = attrName;
	        //var gValue = event.getSource().getValue();
	        var Id1 = event.getSource().getId();
	        
	        cancelButton.setEnabled(true);
	        
	        console.log('selectedEquipment--', selectedEquipment);
	        for(var t=0;t<equipmentButton.length;t++){
	        	if(equipmentButton[t].getText() != attrName){
	        		console.log('equipmentButton: ',equipmentButton[t].setEnabled(false));
	        	}
	        	console.log('equipmentButton: ',equipmentButton[t].getText());
	        }
	        
	      }
	    function getReasonCode(event) {

	    	var attrName = event.getSource().getText();
	        
	    	var splitarr = attrName.split('(');
	    	
	    	selectedReasonCodeDesc = splitarr[0];
	        selectedReasonCode = splitarr[1].replace(')','');
	        cancelButton.setEnabled(true);
	        
	       
	        console.log('selected reasonCodeButton splitarr1--', selectedReasonCode);
	        console.log('selected selectedReasonCodeDesc splitarr1--', selectedReasonCodeDesc);
	        
	        for(var t=0;t<reasonCodeButton.length;t++){
	        	
	        	var temp =reasonCodeButton[t].getText().split('(');
	        	var looparr=temp[1].replace(')','');
	        	if(looparr != selectedReasonCode){
	        		console.log('reasonCodeButton: ',reasonCodeButton[t].setEnabled(false));
	        	}
	        	console.log('reasonCodeButton: ',reasonCodeButton[t].getText());
	        }
	        console.log('selectedReasonCode--', selectedReasonCode);
		  }
	    
	    function insertEquipmentReasonCode(equpID,ResnCd,ReasonCodeDesc){
	    	
	    	var epmentID = equpID;
	    	var resnCodeName = ResnCd;
	    	var resnCodeDesc = ReasonCodeDesc;
	    	var problemUrl = '/'+schemaPackName+'/xsds/shopfloor/InsertEquipmenDefectsLog.xsjs';
	    	
	    	 var viewData = {};
	    	    viewData.euipmentID = epmentID;
	    	    viewData.reasonCodeName = resnCodeName;
	    	    viewData.ReasonCodesDescription = resnCodeDesc;
	    	    viewData.sessionUserId = sessionUserId;
	    	    viewData.schemaName = schemaPackName;
	    	    viewData.cdsName = cdsName;
	    	$.ajax({
	    		method : 'POST',
	    		url : problemUrl,
	    		contentType : "application/json",
	    		data : JSON.stringify(viewData),
	    		beforeSend : function(data) {
	    			sap.ui.core.BusyIndicator.show(0);
	    		},
	    		complete : function(data) {
	    			sap.ui.core.BusyIndicator.hide();
	    		},
	    		async:false,
	    		success : function(response) {
	    			
	    			console.log("Entered into Success "+response);
	    			equipmenDefects();
	    		},
	    		error : function(jqXHR, textStatus,errorThrown) {/*
	    			if (jqXHR.responseText == undefined) {
	    				oResult.setText('undefined value from server');
	    			} else {

	    				oResult.setText(jqXHR.responseText);
	    			}
	    		*/}
	    	});
	    }
	    // Equipment Wise Defects - end
	    
		// Functions end
		
		// Kishore Changes end
		
			
	        //Kishore code start
			
			//equipmentDefectsLayout.createRow(equipmentDefectsTable);
			
	        equipmentPanel.setTitle(new sap.ui.core.Title({text : "Equipments"}));
	        equipmentPanel.removeAllContent();
			equipmentPanel.addContent(equipmentLayout);
			
			
			
			
			
			reasonCodePanel.setTitle(new sap.ui.core.Title({text : "Reason Codes"}));						
			reasonCodePanel.removeAllContent();
			reasonCodePanel.addContent(reasonCodeLayout);
			
			var reasonCodeCell = new sap.ui.commons.layout.MatrixLayoutCell();
			reasonCodeCell.setColSpan(10);
			reasonCodeCell.addContent(reasonCodePanel);
			
			equipmentDefectsPanel.setTitle(new sap.ui.core.Title({text : "Equipment Wise Reason Codes"}));						
			equipmentDefectsPanel.removeAllContent();
			equipmentDefectsPanel.addContent(equipmentDefectsTable);
			
			
			var equipmentDefectsCell = new sap.ui.commons.layout.MatrixLayoutCell();
			equipmentDefectsCell.setColSpan(10);
			equipmentDefectsCell.addContent(equipmentDefectsPanel);
			
			
			
			
			
			//
			
			
			var cancelButton1 = new sap.ui.commons.Button({
				text : "Cancel2",
				style : sap.ui.commons.ButtonStyle.Accept,
				enabled: false,
				press : function(){
					
					for(var t=0;t<equipmentButton.length;t++){
						equipmentButton[t].setEnabled(true);
			        }
			        for(var t=0;t<reasonCodeButton.length;t++){
			        	reasonCodeButton[t].setEnabled(true);
			        }
				}
			});
			
			var cancelButton2 = new sap.ui.commons.Button({
				text : "Cancel2",
				style : sap.ui.commons.ButtonStyle.Accept,
				enabled: false,
				press : function(){
					
					for(var t=0;t<equipmentButton.length;t++){
						equipmentButton[t].setEnabled(true);
			        }
			        for(var t=0;t<reasonCodeButton.length;t++){
			        	reasonCodeButton[t].setEnabled(true);
			        }
				}
			});
			
			
			var TestLayout = new sap.ui.commons.layout.MatrixLayout({
				layoutFixed : true,
				width : '300px',
				columns : 2,
				widths : [ '180px', '180px']
			});
			
			TestLayout.createRow(saveButton,cancelButton1);
			
			var TestPanel = new sap.ui.commons.Panel({
				width: "300px"
			});
			
			TestPanel.setTitle(new sap.ui.core.Title({text : "Equipment Wise Reason Codes 1"}));						
			TestPanel.removeAllContent();
			TestPanel.addContent(TestLayout);
			
			
			
			// 2
			
			
			var TestLayout1 = new sap.ui.commons.layout.MatrixLayout({
				layoutFixed : true,
				width : '300px',
				columns : 2,
				widths : [ '60px', '60px']
			});
			
			
			
			
			TestLayout1.createRow(cancelButton,cancelButton2);
			
			var TestPanel1 = new sap.ui.commons.Panel({
				width: "300px"
			});
			
			TestPanel1.setTitle(new sap.ui.core.Title({text : "Equipment Wise Reason Codes 23456"}));						
			TestPanel1.removeAllContent();
			TestPanel1.addContent(TestLayout1);
			
			
			

			var TestLayout3 = new sap.ui.commons.layout.MatrixLayout({
				layoutFixed : true,
				width : '1000px',
				columns : 2,
				widths : [ '500px', '500px']
			});
			
			var ButtonLayout = new sap.ui.commons.layout.MatrixLayout({
				layoutFixed : true,
				width : '1000px',
				columns : 2,
				widths : [ '100px', '700px']
			});
			
			var buttonCell = new sap.ui.commons.layout.MatrixLayoutCell();
			buttonCell.setColSpan(10);
			buttonCell.addContent(ButtonLayout);
			
			
			
			/*for(var p=0; p<secEquipmentPanel.length;p++){
				TestLayout3.createRow(secEquipmentPanel[p],secEquipmentPanel[p+1]);
				layoutUnit.createRow(TestLayout3);
			}*/
			for(var p=0; p<secEquipmentPanel.length;p++){
				TestLayout3.createRow(secEquipmentPanel[p],secEquipmentPanel[p+1]);
				layoutUnit.createRow(TestLayout3);
				p = p+1;
			}
			
			
			/*for(var p=0; p<secEquipmentCell.length;p++){
			layoutUnit.createRow(secEquipmentCell[p],secEquipmentCell[p+1]);
			p=p+1;
		}*/
		
			//layoutUnit.createRow(equipmentCell,new sap.ui.commons.layout.MatrixLayoutCell());
        	layoutUnit.createRow(reasonCodeCell,new sap.ui.commons.layout.MatrixLayoutCell());
        	
        	ButtonLayout.createRow(saveButton,cancelButton);
        	layoutUnit.createRow(buttonCell,new sap.ui.commons.layout.MatrixLayoutCell());
        	layoutUnit.createRow("",new sap.ui.commons.layout.MatrixLayoutCell());
        
        	layoutUnit.createRow(equipmentDefectsCell);
			
		
	        return layoutUnit;
	}
});
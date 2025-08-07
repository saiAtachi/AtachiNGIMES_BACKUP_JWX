sap.ui.jsview("app.view.consumption", {

	getControllerName: function() {
		return "app.view.consumption";
	},
	
	createContent : function(oController) {
		
		// create login
		
		console.log('Inside consumption view');
		var consumptionPage = new sap.m.Page({
      title:"Consumption ["+SHOPFLOOR_OPERATION_NAME+"]" + "[" +ACTIVE_CONFIGURATION_OBJ.ConfigurationName+"]",
      showNavButton: true,
      footer: oFooter,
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
		//consumptionPage.setTitle("Consumption ["+SHOPFLOOR_OPERATION_NAME+"]" + "[" +ACTIVE_CONFIGURATION_OBJ.ConfigurationName+"]");
  return consumptionPage;
  
  function getControls() {
    var vbox = new sap.m.FlexBox({
            items: [
                    unitLabel = new sap.m.Text({text:"Unit Number:"}).addStyleClass("label1"),
                    unitSearch = new sap.m.SearchField("unitSearch",{placeholder:"Enter Unit Number",
                      liveChange :oController.onChangeUnitNumber,width:'250px'
                    }),
                    partLabel = new sap.m.Text({text:"Part Number:"}).addStyleClass("label1"),
                    partNumberInput = new sap.m.Select("partInput",{placeholder:"Enter Part Number",width:'250px'}),
                    partTypeLabel = new sap.m.Text({text:"Part Type:"}).addStyleClass("label1"),
                    partTypeTF = new sap.m.Input("parttypeInput",{placeholder:"Part Type",width:'250px'}),                   

                    partSeriallbl = new sap.m.Text({text:"Part Serial:"}).addStyleClass("label1"),
                    partSerialTF = new sap.m.Input("partserialInput",{placeholder:"Part Serial",width:'250px'}),                    
                    quantityLabel = new sap.m.Text({text:"Quantity:"}).addStyleClass("label1"),
                    quantityInput = new sap.m.Input("quantityInput",{placeholder:"Enter Quantity",width:'250px'}),
                     
          new sap.m.Button({text: 'Consume', 
            type: sap.m.ButtonType.Emphasized,
            press:consumeData
          }).addStyleClass("buttonStyle"),
          
          headerConsumption = new sap.m.Text("headerConsumption",{visible:false}).addStyleClass("headerText"), 
          
          
          panel =   new sap.m.Panel({
           
              content: [
            consumptionStatusTable = new sap.m.Table("consumptionStatusTable",{
            growing : true,
            growingThreshold: 2,
            mode: "SingleSelectLeft",
            width: "800px",
          //  growingScrollToLoad : false,
            selectionChange:oController.onRowSelect
		        		 }),
		  	    	 									 					

              ],
              width: screen.width+"px",
              
             
              }),
             
              scroll = new sap.m.ScrollContainer({
     			 width : screen.width+"px",
     		     horizontal : true,
     		     vertical : true,
     		   	}),
     		    scroll.addContent(consumptionStatusTable),
          
          
        /*  consumptionStatusTable = new sap.m.Table("consumptionStatusTable",{
            growing : true,
            growingThreshold: 2,
            //inset : false,
            mode: "SingleSelectLeft",
            //showUnread : true,
            growingScrollToLoad : false,
            selectionChange:oController.onRowSelect
            })
          */
            ],
            direction:"Column",
            justifyContent: sap.m.FlexJustifyContent.Start,
            alignItems: sap.m.FlexAlignItems.Center
    });
    
    //adding header to table
    consumptionStatusTable.addColumn(new sap.m.Column({
      header: new sap.m.Label({text: "BomItem"}).addStyleClass("sapMListTbl sapMLabel"),
      hAlign : "Left",
      popinDisplay : "Inline",
      minScreenWidth : "XXSmall",
      width : "40%",
      //demandPopin : true
      }));  
    
    consumptionStatusTable.addColumn(new sap.m.Column({
        header: new sap.m.Label({text: "PartName"}).addStyleClass("sapMListTbl sapMLabel"),
        hAlign : "Left",
        width : "30%",
        popinDisplay : "Inline",
        minScreenWidth : "XXSmall"
        //demandPopin : true
        }));

    consumptionStatusTable.addColumn(new sap.m.Column({
        header: new sap.m.Label({text: "Planned Qty"}).addStyleClass("sapMListTbl sapMLabel"),
        hAlign : "Left",
        width : "30%",
        minScreenWidth : "XXSmall"
        //demandPopin : true
        }));
      
    consumptionStatusTable.addColumn(new sap.m.Column({
        header: new sap.m.Label({text: "Consumed Qty"}).addStyleClass("sapMListTbl sapMLabel"),
        hAlign : "Left",
        width : "20%",
        popinDisplay : "Inline",
        minScreenWidth : "XXSmall"
        //demandPopin : true
        }));
    
    partNumberInput.attachChange(function() {
  	  console.log("s");
  	  if(this.getSelectedItem().getText()!=null && this.getSelectedItem().getText()!=""){
       	 var Part = this.getSelectedItem().getText().split("__");
       	 var oAttributeMapData_part = {};
  				oAttributeMapData_part.EntityName = "Part";
  				oAttributeMapData_part.Condition =  [{ColumnName : "PartName",Value : Part[0]},{ColumnName : "PartRevision",Value : Part[1]}];
  				oAttributeMapData_part.Projection = {
  					PartType:true,
  					UOM:true
  				};
  				$.ajax({	type : "POST",
  							url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",
  							contentType : "application/json",
  							data : JSON.stringify(oAttributeMapData_part),
  							dataType : "json",
  							success : function(data) {
  								console.log("data",data);
  								partTypeTF.setValue(data[0].PartType);
  								quantityLabel.setText("Quantity/"+data[0].UOM);
  								if(data[0].UOM=="EACH"){
  									quantityInput.setValue("1");
  									quantityInput.setEnabled(false);
  								}else{
  									quantityInput.setEnabled(true);
  								}
  								//consumptionStatusData();
  	              				//viewData.EntityName = "ConsumptionPlan";
  	              				//viewData.Match      = {UnitKey : {UnitNumber : unitNumberTF.getValue()}};
  	                      	    //viewData.Projection = {UnitKey:{UnitKey:true},OrderItemKey:{OrderItemKey:true},BomItemKey:{BomItemName:true,Sequence:true,WorkflowKey:{WorkflowName:true},WorkflowStepKey:{SourceName:true}},PartKey:{PartName:true,PartType:true,PartRevision:true},PlannedQty:true,WorkFlow:true,PlanCreationTime:true};
  								
  							},
  							error : function(response) {
  								sap.m.MessageToast.show("Request Failed==>",response);
  								if (response.responseText.indexOf('<html>') == -1)
  									sap.m.MessageToast.show(JSON.stringify(response.responseText));
  								else
  									sap.m.MessageToast.show("Invalid Service Name");
  							},

  						});
  				}
    });
    
    
    partTypeTF.setEnabled(false);
    function inputFieldValidation(){
    	if(unitSearch.getValue() == ""){
    		//unitSearch.setValueState(sap.ui.core.ValueState.Error);
    		sap.m.MessageToast.show("Please enter Unit Number !");
    		return false;
    	}
    	if(partNumberInput.getSelectedItem().getText()==""){
    		
    		sap.m.MessageToast.show("Please select Part number !");
    		return false;
    	}
    	if(quantityInput.getValue() == ""||quantityInput.getValue() == 0){
    		quantityInput.setValueState(sap.ui.core.ValueState.Error);
    		sap.m.MessageToast.show("Quantity field should be empty or zero !");
    		return false;
    	}
    	
    	if(partSerialTF.getValue() == ""||partSerialTF.getValue() == 0){
    		partSerialTF.setValueState(sap.ui.core.ValueState.Error);
    		sap.m.MessageToast.show("Part Serial field should be empty or zero !");
    		return false;
    	}
    	
    	//unitSearch.setValueState(sap.ui.core.ValueState.None);
    	quantityInput.setValueState(sap.ui.core.ValueState.None);
    	partSerialTF.setValueState(sap.ui.core.ValueState.None);
    	return true;
    }
    function consumeData() 
    {  
    	if(inputFieldValidation()){
    	var PartNumber=partNumberInput.getSelectedItem().getText();
    	console.log("Ok",partNumberInput.getSelectedItem().getText());
        console.log("Ok2",PartNumber);
  	  if (unitSearch.getValue() != null && PartNumber != null
                && quantityInput.getValue() != null && unitSearch.getValue() != "" 
                && PartNumber!= "" && quantityInput.getValue() != "") {
       	 
       	 if(parseFloat(quantityInput.getValue())>0)
       	 { 
       	            var part = PartNumber.split("__");
       	            var partNumber=null;
       	            partNumber = part[0];
                    	var consumptionData = {};
                    	var createJSONData={};
       	 			    consumptionData.ContextId           =  CONTEXT_OBJECT.ContextId;  
                		consumptionData.partNumber          =  partNumber;
                		consumptionData.partRevision        =  part[1];
                		consumptionData.unitNumberTF        =  unitSearch.getValue();
                		consumptionData.partSerial          =  partSerialTF.getValue(); 
                		consumptionData.quantityTF			=  quantityInput.getValue();
                		consumptionData.Match    			=  {UnitKey : {UnitNumber : unitSearch.getValue().trim()},ConsumedPart:{PartName:partNumber}};
                		consumptionData.Match1    			=  {UnitKey : {UnitNumber : unitSearch.getValue().trim()},PartKey:{PartName:partNumber}};
                		createJSONData.JSONEntityData       =  consumptionData;
                		$.ajax({
                		type : "POST",
                		url : "/AtachiNGIMES/xsds/shopfloor/CreateConsumption.xsjs",
                		contentType : "application/json",
                		data : JSON.stringify(createJSONData),
                		dataType : "json",
                		success : function(data) 
                		{
                			sap.m.MessageToast.show(data);
                			//consumptionStatusData();
                			          					
                		},
                		error : function(response) 
                		{
                			sap.m.MessageToast.show("Request Failed==>",response);
                			if (response.responseText.indexOf('<html>') == -1)
                				sap.m.MessageToast.show(JSON.stringify(response.responseText));
                			else
                				sap.m.MessageToast.show("Invalid Service Name");
                		},
                });     	 			
       	 			
        }
   	 else {
   		sap.m.MessageToast.show("Please Enter Valid Quantity");
          }
        	
              } else {
              	sap.m.MessageToast.show("Please enter all the field!");
                }
    }
  	}

     return vbox;

    }
  
 
		
	}
});
Array.prototype.removeValue = function(name, value) {
    var array = $.map(this, function(v, i) {
        return v["ConfigurationAttribute"][name] !== value ? null : v;
    });
    this.length = 0; 
    this.push.apply(this, array); 
};
sap.ui.jsview("com.atachi.base.shopfloor.PurdueEquipmentMaintenance", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.PurdueEquipmentMaintenance";
    },
    createContent: function(oController) {
    	 var oLayout = new sap.ui.commons.layout.MatrixLayout({
             columns: 1,
             width: "100%"
         }); 
    //********************	 
    	var seconds = 0;
 	    var minutes = 0;
 	    var hours = 0;
 	    var t;
   //********************** 	 
    	 var purduePanel = new sap.ui.commons.Panel();
    	 purduePanel.setTitle(new sap.ui.core.Title({
             text:  " Purdue ",
             width: "100%",
             //height: '500%'
         }));
    	 var PurdueLayoutcell = new sap.ui.commons.layout.MatrixLayoutCell();
    	 PurdueLayoutcell.setColSpan(4)
    	 
    	 var PurdueLayout = new sap.ui.commons.layout.MatrixLayout({
            // layoutFixed: true,
             width: '1080px',
             columns: 4,
             widths: ['270px', '270px', '270px','270px']
         })
    	 
    	 var batchLabel = new sap.ui.commons.Label({
             text: "Batch:"
         });
         var batchText = new sap.ui.commons.TextField({
             editable: true,
             change : function(){
            	// moldsizeflag = false;
					if(batchText.getValue() !='' && batchText.getValue() != null && batchText.getValue() != undefined)
					{
						batchText.setValueState(sap.ui.core.ValueState.Success);
						//moldsizeflag = true;
						
					}
             }
         });
         
       var ProductTypeLabel = new sap.ui.commons.Label({
             text: "Product Type:"
         });
         
        var ProductTypedropdown = new sap.ui.commons.DropdownBox({
             editable: true,
             change: function(oEvent) {
            			
					 if(ProductTypedropdown.getValue() !='' && ProductTypedropdown.getValue() != null && ProductTypedropdown.getValue() != undefined && ProductTypedropdown.getValue() != 'Select') {
						 ProductTypedropdown.setValueState(sap.ui.core.ValueState.Success);
					}
             }				  
         });
        ProductTypedropdown.addItem(new sap.ui.core.ListItem({
             text: "Select"
         }));
        
        var ProductionTypeLabel = new sap.ui.commons.Label({
            text: "Production Type:"
        });
        
       var ProductionTypedropdown = new sap.ui.commons.DropdownBox({
            editable: true,
            change: function(oEvent) {
            	 if(ProductionTypedropdown.getValue() !='' && ProductionTypedropdown.getValue() != null && ProductionTypedropdown.getValue() != undefined && ProductionTypedropdown.getValue() != 'Select') {
            		 ProductionTypedropdown.setValueState(sap.ui.core.ValueState.Success);
				}
            }
        });
       ProductionTypedropdown.addItem(new sap.ui.core.ListItem({
            text: "Select"
        }));
       ProductionTypedropdown.addItem(new sap.ui.core.ListItem({
           text: "Large Production"
       }));
       ProductionTypedropdown.addItem(new sap.ui.core.ListItem({
           text: "Small Production"
       }));
       
       var ActualqtyLabel = new sap.ui.commons.Label({
           text: "Actual Qty:"
       });
       var ActualQtyText = new sap.ui.commons.TextField({
           editable: true,
           change  : function(){
        	   if(ActualQtyText.getValue() !='' && ActualQtyText.getValue() != null && ActualQtyText.getValue() != undefined)
				{
        		   ActualQtyText.setValueState(sap.ui.core.ValueState.Success);					
				}
           }
       });
       
       var PressNameLabel = new sap.ui.commons.Label({
           text: "Press Name:"
       });
       
      var PressNamedropdown = new sap.ui.commons.DropdownBox({
           editable: true,
           change: function(oEvent) {
        	   if(PressNamedropdown.getValue() !='' && PressNamedropdown.getValue() != null && PressNamedropdown.getValue() != undefined && PressNamedropdown.getValue() != 'Select') {
        		   PressNamedropdown.setValueState(sap.ui.core.ValueState.Success);
				}
           }
       });
      PressNamedropdown.addItem(new sap.ui.core.ListItem({
           text: "Select"
       }));
      
      var MaintenanceTypeLabel = new sap.ui.commons.Label({
          text: "Maintenance Type:"
      });
      
     var MaintenanceTypedropdown = new sap.ui.commons.DropdownBox({
          editable: true,
          change: function(oEvent) {
        	  if(MaintenanceTypedropdown.getValue() !='' && MaintenanceTypedropdown.getValue() != null && MaintenanceTypedropdown.getValue() != undefined && MaintenanceTypedropdown.getValue() != 'Select') {
        		  MaintenanceTypedropdown.setValueState(sap.ui.core.ValueState.Success);
        		  cleanButton.setText("CLEAN");
				}
        	  else{
        		  cleanButton.setText("");
        	  }
        		  
          }
      });
     MaintenanceTypedropdown.addItem(new sap.ui.core.ListItem({
          text: "Select"
      }));
     MaintenanceTypedropdown.addItem(new sap.ui.core.ListItem({
         text: "CO clean"
     }));
     MaintenanceTypedropdown.addItem(new sap.ui.core.ListItem({
         text: "MPC clean"
     }));
     MaintenanceTypedropdown.addItem(new sap.ui.core.ListItem({
         text: "PC clean"
     }));
     MaintenanceTypedropdown.addItem(new sap.ui.core.ListItem({
         text: "Setup Time"
     }));
     MaintenanceTypedropdown.addItem(new sap.ui.core.ListItem({
         text: "Run Time"
     }));
     MaintenanceTypedropdown.addItem(new sap.ui.core.ListItem({
         text: "Repair Time"
     }));
     
     var PurdueLayout1 = new sap.ui.commons.layout.MatrixLayout({
          layoutFixed: true,
          width: '1080px',
          columns: 3,
          widths: ['360px', '360px', '360px']
      })
     var startButton = new sap.ui.commons.Button({
         width : '220px',
         height : '60px',
         text : "START",
         style: sap.ui.commons.ButtonStyle.Accept,
         icon: 'sap-icon://media-play',
         press: function(){
            if(verifyInputField()) {
            	timer();
            }
         	
         }
     });
     
     var stopButton = new sap.ui.commons.Button({
         width : '220px',
         height : '60px',
         text : "STOP",
         style: sap.ui.commons.ButtonStyle.Accept,
         icon: 'sap-icon://stop',
         press: function(){
         	console.log("time-->"+t);
         	 clearTimeout(t);
         }         
     });
     var resetButton = new sap.ui.commons.Button({
         width : '220px',
         height : '60px',
         text : "RESET",
         style: sap.ui.commons.ButtonStyle.Accept,
         icon: 'sap-icon://restart',
         press: function(){
         	 seconds = 0; minutes = 0; hours = 0;
         	timerTextView.setText("00:00:00");
         	clean()
         }
         
     });
     var PurdueTimerLayout = new sap.ui.commons.layout.MatrixLayout({
         layoutFixed: true,
         width: '1080px',
         columns: 3,
         widths: ['80px','540px', '540px']
     })
     var cleanButton = new sap.ui.commons.Button({
         text: "",
         width : '300px',
         height : '50px',
         style: sap.ui.commons.ButtonStyle.Accept,
         
     }).addStyleClass("Purduelable-text");
     var timerTextView = new sap.ui.commons.TextView(	{
			width : '300px',
	        height : '50px',
			textAlign:sap.ui.core.TextAlign.Center,
			text : "00:00:00",
			textAlign:sap.ui.core.TextAlign.Center,
			design: sap.ui.commons.TextViewDesign.H1
	 }).addStyleClass("PurdueTimerlable-text");
     
     var PurdueOEELayout = new sap.ui.commons.layout.MatrixLayout({
          layoutFixed: true,
          width: '1080px',
          columns: 4,
          widths: ['270px', '270px', '270px','270px']
      })
     var performanceTextView = new sap.ui.commons.TextView(	{
			text : "PERFORMANCE",
			width : '200px',
	        height : '50px',
			textAlign:sap.ui.core.TextAlign.Center,
			design: sap.ui.commons.TextViewDesign.H1
	 }).addStyleClass("Purduelable-text");
     var availabilityTextView = new sap.ui.commons.TextView(	{
			text : "AVAILABILITY",
			width : '200px',
	        height : '50px',
			textAlign:sap.ui.core.TextAlign.Center,
			design: sap.ui.commons.TextViewDesign.H1
	 }).addStyleClass("Purduelable-text");
     var qualityTextView = new sap.ui.commons.TextView(	{
			text : "QUALITY",
			width : '200px',
	        height : '50px',
			textAlign:sap.ui.core.TextAlign.Center,
			design: sap.ui.commons.TextViewDesign.H1
	 }).addStyleClass("Purduelable-text");
     var oeeTextView = new sap.ui.commons.TextView(	{
			text : "OEE",
			width : '200px',
	        height : '50px',
			textAlign:sap.ui.core.TextAlign.Center,
			design: sap.ui.commons.TextViewDesign.H1
	 }).addStyleClass("Purduelable-text");
     var performanceButton = new sap.ui.commons.Button({
         width : '200px',
         height : '150px',
         
     });
     var availabilityButton = new sap.ui.commons.Button({
        // text: "RESET",
         width : '200px',
         height : '150px',
         
     });
     var qualityButton = new sap.ui.commons.Button({
         width : '200px',
         height : '150px',
         
     });
     var oeeeButton = new sap.ui.commons.Button({
         //text: "RESET",
         width : '200px',
         height : '150px',
         
     });
     
     
     
     var oAttributePurdueData_part = {};
     oAttributePurdueData_part.EntityName = "Part";
     oAttributePurdueData_part.Condition =  [{ColumnName : "PartType",Value : "PRODUCT"}];
     oAttributePurdueData_part.Projection = {
    		 PartName: true,
         //PartRevision : true
     };
     oAttributePurdueData_part.schemaName = schemaPackName;
     oAttributePurdueData_part.cdsName = cdsName;
     $.ajax({
         type: "POST",
         url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
         contentType: "application/json",
         data: JSON.stringify(oAttributePurdueData_part),
         dataType: "json",
         beforeSend: function(data) {
             sap.ui.core.BusyIndicator.show(0);
         },
         complete: function(data) {
             sap.ui.core.BusyIndicator.hide();
         },
         success: function(data) {
             for (var i = 0; i < data.length; i++) {
            	 ProductTypedropdown.addItem(new sap.ui.core.ListItem({
                     text: data[i].PartName
                 }));
             }
            
         },
         error: function(response) {
             console.log("Request Failed==>", response);
             if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
             else ServerResponse.setText("Invalid Service Name");
         },
     });
     
     var oAttributePurdueData_pressname = {};
     oAttributePurdueData_pressname.EntityName = "Equipment";
     oAttributePurdueData_pressname.Condition =  [{ColumnName : "Category.EquipmentCategoryName",Value : "PRODUCTION"}];
     oAttributePurdueData_pressname.Projection = {
    		 EquipmentName: true,
         //PartRevision : true
     };
     oAttributePurdueData_pressname.schemaName = schemaPackName;
     oAttributePurdueData_pressname.cdsName = cdsName;
     $.ajax({
         type: "POST",
         url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService.xsjs",
         contentType: "application/json",
         data: JSON.stringify(oAttributePurdueData_pressname),
         dataType: "json",
         beforeSend: function(data) {
             sap.ui.core.BusyIndicator.show(0);
         },
         complete: function(data) {
             sap.ui.core.BusyIndicator.hide();
         },
         success: function(data) {
             for (var i = 0; i < data.length; i++) {
            	 PressNamedropdown.addItem(new sap.ui.core.ListItem({
                     text: data[i].EquipmentName
                 }));
             }
            
         },
         error: function(response) {
             console.log("Request Failed==>", response);
             if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
             else ServerResponse.setText("Invalid Service Name");
         },
     });
     
     //************************************* Timer ********************************************
    
function add() {
 seconds++;
 if (seconds >= 60) {
     seconds = 0;
     minutes++;
     if (minutes >= 60) {
         minutes = 0;
         hours++;
     }
 }
 console.log(hours+":"+minutes+":"+seconds);
 timerTextView.setText ((hours ? (hours > 9 ? hours : "0" + hours) : "00") + ":" + (minutes ? (minutes > 9 ? minutes : "0" + minutes) : "00") + ":" + (seconds > 9 ? seconds : "0" + seconds));

 timer();
}
function timer() {
 t = setTimeout(add, 1000);
}
     //****************************************************************************************

function verifyInputField()
{
	
	if(batchText.getValue().trim() =='' || batchText.getValue() == null || batchText.getValue() == undefined)
	{
		batchText.setValueState(sap.ui.core.ValueState.Error);
		mbox("ERROR","Batch",ValidationMessages.ATA_0016_EMPTY);
		return false;
	}
	else if (ProductTypedropdown.getValue() == '' || ProductTypedropdown.getValue() == null || ProductTypedropdown.getValue() == undefined || ProductTypedropdown.getValue() == 'Select') {
		ProductTypedropdown.setValueState(sap.ui.core.ValueState.Error);
        mbox("ERROR", "Product Type", ValidationMessages.ATA_0016_EMPTY);
        return false;
    }
	else if (ProductionTypedropdown.getValue() == '' || ProductionTypedropdown.getValue() == null || ProductionTypedropdown.getValue() == undefined || ProductionTypedropdown.getValue() == 'Select') {
		ProductionTypedropdown.setValueState(sap.ui.core.ValueState.Error);
        mbox("ERROR", "Producttion Type", ValidationMessages.ATA_0016_EMPTY);
        return false;
    }
	else if(ActualQtyText.getValue().trim() =='' || ActualQtyText.getValue() == null || ActualQtyText.getValue() == undefined)
	{
		ActualQtyText.setValueState(sap.ui.core.ValueState.Error);
		mbox("ERROR","Actual Qty",ValidationMessages.ATA_0016_EMPTY);
		return false;
	}
	else if (PressNamedropdown.getValue() == '' || PressNamedropdown.getValue() == null || PressNamedropdown.getValue() == undefined || PressNamedropdown.getValue() == 'Select') {
		PressNamedropdown.setValueState(sap.ui.core.ValueState.Error);
        mbox("ERROR", "Press Name", ValidationMessages.ATA_0016_EMPTY);
        return false;
    }
	else if (MaintenanceTypedropdown.getValue() == '' || MaintenanceTypedropdown.getValue() == null || MaintenanceTypedropdown.getValue() == undefined || MaintenanceTypedropdown.getValue() == 'Select') {
		MaintenanceTypedropdown.setValueState(sap.ui.core.ValueState.Error);
        mbox("ERROR", "Maintenance Type", ValidationMessages.ATA_0016_EMPTY);
        return false;
    }
	
	
	
		
return true;
}

function clean() {
	batchText.setValue("");
	ProductTypedropdown.setValue("");
	ProductionTypedropdown.setValue("");
	ActualQtyText.setValue("");
	PressNamedropdown.setValue("");
	MaintenanceTypedropdown.setValue("");
	cleanButton.setText("");
}


         PurdueLayout.createRow(batchLabel,batchText,ProductTypeLabel,ProductTypedropdown)
         PurdueLayout.createRow(ProductionTypeLabel,ProductionTypedropdown,ActualqtyLabel,ActualQtyText)
         PurdueLayout.createRow(PressNameLabel,PressNamedropdown,MaintenanceTypeLabel,MaintenanceTypedropdown)
    	 purduePanel.addContent(PurdueLayout)
    	// PurdueLayout1.createRow("","","")
    	 PurdueLayout1.createRow(startButton,stopButton,resetButton)
    	 purduePanel.addContent(PurdueLayout1)
    	// PurdueTimerLayout.createRow("","","")
    	 PurdueTimerLayout.createRow("",cleanButton,timerTextView)
    	 purduePanel.addContent(PurdueTimerLayout)
    	 
    	 //PurdueOEELayout.createRow("","","","")
    	 PurdueOEELayout.createRow(performanceTextView,availabilityTextView,qualityTextView,oeeTextView)
    	 PurdueOEELayout.createRow(performanceButton,availabilityButton,qualityButton,oeeeButton)
    	 purduePanel.addContent(PurdueOEELayout)
    	 
    	 PurdueLayoutcell.addContent(purduePanel)
    	 
    	 oLayout.createRow(PurdueLayoutcell)
    	 return oLayout;
    	 
    }
});
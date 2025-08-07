
var sapEntityName = "";
sap.ui
        .jsview(
                "com.atachi.base.sap.sap_modification",
                {
                  getControllerName: function() {
                    return "com.atachi.base.sap.sap_modification";
                  },
                  createContent: function(oController) {
                    var sapMapCols=null;
                    var baseSapModel = new sap.ui.model.json.JSONModel();
                    var baseSapConsModel = new sap.ui.model.json.JSONModel();
                    var sapModificationLayout = new sap.ui.commons.layout.MatrixLayout(
                            {
                              layoutFixed: true,
                              width: '1000px'
                              });
                    
                    
                    if(sapKeyGlobal=="UnitLog"){
                    sapModificationLayout.removeAllRows();
                    var sapDataTable = new sap.ui.table.DataTable({
                      width: "100%",
                      visibleRowCount : 10,
                      selectionMode : sap.ui.table.SelectionMode.Single,
                      editable : true
                      //editable : false
                    });
                    var unitCols = {"cols": [
                                                    {"ColumnName": "Unit LogId","BindingAttribute": "UnitLogId"},
                                                    {"ColumnName": "JSON Unit Record","BindingAttribute": "JSONUnitRecord"},
                                                    {"ColumnName": "Creation Time","BindingAttribute": "CreationTime"},
                                                    {"ColumnName": "ERP_Received","BindingAttribute": "ERP_Received"},
                                                    {"ColumnName": "ERP_ErrorMessage","BindingAttribute": "ERP_ErrorMessage"},
                                                    {"ColumnName": "UnitHistoryKey","BindingAttribute": "UnitCompletedRecords/UnitHistoryKey"},
                                                    ]};
                    
                  var unitData = {};
                  unitData.EntityName = "UnitLogForERP";
              	  unitData.Condition = [{ColumnName : "ERP_Received",Value :'N'}];
              	  unitData.Projection = {UnitLogId:true,JSONUnitRecord:true,CreationTime:true,ERP_Received:true,ERP_ErrorMessage:true,UnitCompletedRecords:{UnitHistoryKey:true}};            			  
              	  $.ajax({
    					type : "POST",
    					url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",contentType : "application/json",
    					data : JSON.stringify(unitData),dataType : "json",
    					/*beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},*/success : function(data) 
    					{
    						
    						  baseSapModel.setData({unitRows: data,unitCols: unitCols});
    	                      sapDataTable.setModel(baseSapModel);
    	                      sapDataTable.bindAggregation(
    	                                              "columns",
    	                                              "/unitCols/cols",
    	                                              function(sId,
    	                                                      oContext) {
    	                                                var textTV = new sap.ui.commons.TextView();
    	                                                var bindString = oContext.getProperty("BindingAttribute");
    	                                                return new sap.ui.table.Column(
    	                                                        sId,
    	                                                        {
    	                                                          label: "{ColumnName}",
    	                                                          template: textTV.bindText(bindString),
    	                                                          sortProperty: bindString,
    	                                                          filterProperty: bindString

    	                                                        });
    	                                              });
    	                      sapDataTable.bindRows("/unitRows");
    					},error : function(response) {
  							console.log("Request Failed==>",response);
							if (response.responseText.indexOf('<html>') == -1)
								console.log(JSON.stringify(response.responseText));
							else
								console.log("Invalid Service Name");
						}

              	  	});
                    
                  /*  $.get(capaService + "/sapUnitRecords", function(data) {
                      baseSapModel.setData({unitRows: data,unitCols: unitCols});
                      sapDataTable.setModel(baseSapModel);
                      sapDataTable.bindAggregation(
                                              "columns",
                                              "/unitCols/cols",
                                              function(sId,
                                                      oContext) {
                                                var textTV = new sap.ui.commons.TextView();
                                                var bindString = oContext.getProperty("BindingAttribute");
                                                return new sap.ui.table.Column(
                                                        sId,
                                                        {
                                                          label: "{ColumnName}",
                                                          template: textTV.bindText(bindString),
                                                          sortProperty: bindString,
                                                          filterProperty: bindString

                                                        });
                                              });
                      sapDataTable.bindRows("/unitRows/d/results");
                            }, "json");*/
                    sapModificationLayout.createRow(sapDataTable);
                    
                    }
                    else if(sapKeyGlobal=="Consumption")
                    {
                      sapModificationLayout.removeAllRows();
                      var sapDataTableforConsumption = new sap.ui.table.DataTable({
                       width: "100%",
                      visibleRowCount : 5,
                      selectionMode : sap.ui.table.SelectionMode.Single,
                      editable : true
                    });
                    var consumptionCols = {"cols": [
                                                    {"ColumnName": "Consumption LogId","BindingAttribute": "LogId"},
                                                    {"ColumnName": "JSON Con Record","BindingAttribute": "JSONConsumptionRecord"},
                                                    {"ColumnName": "Creation Time","BindingAttribute": "CreationTime"},
                                                    {"ColumnName": "ERP_Received","BindingAttribute": "ERP_Received"},
                                                    {"ColumnName": "ERP_ErrorMessage","BindingAttribute": "ERP_ErrorMessage"},
                                                    {"ColumnName": "UnitHistoryKey","BindingAttribute": "ConsumedRecords/ConsumptionRecordKey"},
                                                    ]};
                      var unitData = {};
                      unitData.EntityName = "ConsumptionLogForERP";
                	  unitData.Condition = [{ColumnName : "ERP_Received",Value :'N'}];
                	  unitData.Projection = {LogId:true,JSONConsumptionRecord:true,CreationTime:true,ERP_Received:true,ERP_ErrorMessage:true,ConsumedRecords:{ConsumptionRecordKey:true}};            			  
                	  $.ajax({
      					type : "POST",
      					url : "/AtachiNGIMES/xsds/designer/SelectByQueryService.xsjs",contentType : "application/json",
      					data : JSON.stringify(unitData),dataType : "json",
      					/*beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},*/success : function(data) 
      					{
      						baseSapConsModel.setData({consumptionRows: data,consumptionCols: consumptionCols});
                            sapDataTableforConsumption.setModel(baseSapConsModel);
                            sapDataTableforConsumption.bindAggregation(
                                                    "columns",
                                                    "/consumptionCols/cols",
                                                    function(sId,
                                                            oContext) {
                                                      var textTV = new sap.ui.commons.TextView();
                                                      var bindString = oContext.getProperty("BindingAttribute");
                                                      return new sap.ui.table.Column(
                                                              sId,
                                                              {
                                                                label: "{ColumnName}",
                                                                template: textTV.bindText(bindString),
                                                                sortProperty: bindString,
                                                                filterProperty: bindString

                                                              });
                                                    });
                            sapDataTableforConsumption.bindRows("/consumptionRows");
      					},error : function(response) {
    							console.log("Request Failed==>",response);
  							if (response.responseText.indexOf('<html>') == -1)
  								console.log(JSON.stringify(response.responseText));
  							else
  								console.log("Invalid Service Name");
  						}

                	  	});
                    /*$.get(capaService + "/sapConsumedRecords", function(data) {
                    	
                      baseSapConsModel.setData({consumptionRows: data,consumptionCols: consumptionCols});
                      sapDataTableforConsumption.setModel(baseSapConsModel);
                      sapDataTableforConsumption.bindAggregation(
                                              "columns",
                                              "/consumptionCols/cols",
                                              function(sId,
                                                      oContext) {
                                                var textTV = new sap.ui.commons.TextView();
                                                var bindString = oContext.getProperty("BindingAttribute");
                                                return new sap.ui.table.Column(
                                                        sId,
                                                        {
                                                          label: "{ColumnName}",
                                                          template: textTV.bindText(bindString),
                                                          sortProperty: bindString,
                                                          filterProperty: bindString

                                                        });
                                              });
                      sapDataTableforConsumption.bindRows("/consumptionRows/d/results");
                            }, "json");*/
                       sapModificationLayout.createRow(sapDataTableforConsumption);
                      }
                    else
                      sapModificationLayout.removeAllRows();
                    
                    return sapModificationLayout;
                  }});

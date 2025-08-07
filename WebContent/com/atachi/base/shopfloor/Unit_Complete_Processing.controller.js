var selectedRowIndex = -1;
var unitModel = new sap.ui.model.json.JSONModel();

var SHOPFLOOR_DCS_UNIT_KEY = null;

sap.ui
        .controller(
                "com.atachi.base.shopfloor.Unit_Complete_Processing",
                {

                  intializeActions: function() {

                    var unitNumberSF = sap.ui.getCore().byId("unitNumberSF");

                    var unitTable = sap.ui.getCore().byId("UnitDetails");

                    $.get(capaService
                            + "/getUnitsByOperationName(operationNameParam='"
                            + SHOPFLOOR_OPERATION_NAME + "')", function(data) {

                      unitModel.setData({unitRows: data});

                      unitTable.setModel(unitModel);
                      unitTable.bindRows("/unitRows/d/results");

                    }, "json");

                    unitNumberSF
                            .attachSearch(function(oEvent) {

                              var filterValue = oEvent.getParameter("query");
                              if (filterValue != "") {

                                $
                                        .get(
                                                capaService
                                                        + "/getUnitsByUnitNumber(unitNmuber='"
                                                        + filterValue
                                                        + "',operationNameParam='"
                                                        + SHOPFLOOR_OPERATION_NAME
                                                        + "')",
                                                function(data) {

                                                  unitModel
                                                          .setData({unitRows: data});

                                                  unitTable.setModel(unitModel);
                                                  unitTable
                                                          .bindRows("/unitRows/d/results");

                                                }, "json");

                              } else {
                                $
                                        .get(
                                                capaService
                                                        + "/getUnitsByOperationName(operationNameParam='"
                                                        + SHOPFLOOR_OPERATION_NAME
                                                        + "')",
                                                function(data) {

                                                  unitModel
                                                          .setData({unitRows: data});

                                                  unitTable.setModel(unitModel);
                                                  unitTable
                                                          .bindRows("/unitRows/d/results");

                                                }, "json");
                              }

                            });

                    unitNumberSF
                            .attachSuggest(function(oEvent) {

                              var filterValue = oEvent.getParameter("value");
                              if (filterValue != "") {

                                $
                                        .get(
                                                capaService
                                                        + "/getUnitsByUnitNumber(unitNmuber='"
                                                        + filterValue
                                                        + "',operationNameParam='"
                                                        + SHOPFLOOR_OPERATION_NAME
                                                        + "')",
                                                function(data) {

                                                  unitModel
                                                          .setData({unitRows: data});

                                                  unitTable.setModel(unitModel);
                                                  unitTable
                                                          .bindRows("/unitRows/d/results");

                                                }, "json");

                              } else {
                                $
                                        .get(
                                                capaService
                                                        + "/getUnitsByOperationName(operationNameParam='"
                                                        + SHOPFLOOR_OPERATION_NAME
                                                        + "')",
                                                function(data) {

                                                  unitModel
                                                          .setData({unitRows: data});

                                                  unitTable.setModel(unitModel);
                                                  unitTable
                                                          .bindRows("/unitRows/d/results");

                                                }, "json");
                              }
                            });
                    unitTable.attachRowSelect(function(event) {
                      selectedRowIndex = event.getParameter("rowContext");

                      SHOPFLOOR_DCS_UNIT_KEY = unitModel.getProperty("UnitKey",
                              selectedRowIndex);
                      /*var commentUnitid = sap.ui.getCore().byId("commentUnitId");
                      commentUnitid.getEnabled(true);*/
                      console
                              .log("Selected Unit Key="
                                      + SHOPFLOOR_DCS_UNIT_KEY);
                      

                    });

                  },
                  startUnit: function() {

                    var oResult = sap.ui.getCore().byId("serverResponseTV");

                    var status = unitModel.getProperty("Status",
                            selectedRowIndex);
                    if (status == "UNIT_QUEUED") {
                      var aUrl1 = 'com/atachi/base/core/services/unit.xsjs?';

                      aUrl1 = addURLParams(aUrl1, 'cmd', 'startUnit');

                      aUrl1 = addURLParams(aUrl1, 'unitKey', unitModel
                              .getProperty("UnitStatusKey", selectedRowIndex));
                      aUrl1 = addURLParams(aUrl1, 'currentOperationName',
                              SHOPFLOOR_OPERATION_NAME);
                      aUrl1 = addURLParams(aUrl1, 'ESignature',
                              eSignUserTF.getValue());
                      // Transaction related parameters

                      aUrl1 = addURLParams(aUrl1, 'equipmentName',
                              CONTEXT_OBJECT.equipmentName);
                      aUrl1 = addURLParams(aUrl1, 'operationName',
                              CONTEXT_OBJECT.operationName);
                      aUrl1 = addURLParams(aUrl1, 'productionLine',
                              CONTEXT_OBJECT.productionLineName);
                      aUrl1 = addURLParams(aUrl1, 'workFlowName',
                              CONTEXT_OBJECT.workFlowName);
                      aUrl1 = addURLParams(aUrl1, 'factoryId',
                              CONTEXT_OBJECT.factoryName);
                      aUrl1 = addURLParams(aUrl1, 'employeeId', sessionUserId);

                      $.ajax({url: aUrl1, method: 'GET',

                      success: function(myTxt) {

                        if (myTxt == undefined) {
                          oResult.setText('undefined value from server');
                        } else {

                          oResult.setText(myTxt);
                          refreshUnitTable();

                        }
                      }, error: function(jqXHR, textStatus, errorThrown) {
                        if (jqXHR.responseText == undefined) {
                          oResult.setText('undefined value from server');
                        } else {

                          oResult.setText(jqXHR.responseText);
                        }
                      }});

                    } else {
                      oResult.setText("This unit in "+status+" status, So this action not allowed");
                    }

                  },
                  completeUnit: function() {

                    var oResult = sap.ui.getCore().byId("serverResponseTV");

                    var status = unitModel.getProperty("Status",
                            selectedRowIndex);
                    if (status == "UNIT_STARTED") {

                      var aUrl1 = 'com/atachi/base/core/services/unit.xsjs?';

                      aUrl1 = addURLParams(aUrl1, 'cmd', 'completeUnit');

                      aUrl1 = addURLParams(aUrl1, 'unitKey', unitModel
                              .getProperty("UnitStatusKey", selectedRowIndex));
                      aUrl1 = addURLParams(aUrl1, 'currentOperationName',
                              SHOPFLOOR_OPERATION_NAME);
                      aUrl1 = addURLParams(aUrl1, 'completionReason',
                              reasonCodeDropBox.getValue());
                      
                      aUrl1 = addURLParams(aUrl1, 'defectReason',
                              defectCodeDropBox.getValue());
                      
                   
                      aUrl1 = addURLParams(aUrl1, 'ESignature',
                              eSignUserTF.getValue());
                      aUrl1 = addURLParams(aUrl1, 'contextId',
                              CONTEXT_OBJECT.contextId);

                      // Transaction related parameters

                      aUrl1 = addURLParams(aUrl1, 'equipmentName',
                              CONTEXT_OBJECT.equipmentName);
                      aUrl1 = addURLParams(aUrl1, 'operationName',
                              CONTEXT_OBJECT.operationName);
                      aUrl1 = addURLParams(aUrl1, 'productionLine',
                              CONTEXT_OBJECT.productionLineName);
                      aUrl1 = addURLParams(aUrl1, 'workFlowName',
                              CONTEXT_OBJECT.workFlowName);
                      aUrl1 = addURLParams(aUrl1, 'factoryId',
                              CONTEXT_OBJECT.factoryName);
                      aUrl1 = addURLParams(aUrl1, 'employeeId', sessionUserId);

                      console.log("Request Url=" + aUrl1);

                      $.ajax({url: aUrl1, method: 'GET',

                      success: function(myTxt) {

                        if (myTxt == undefined) {
                          oResult.setText('undefined value from server');
                        } else {

                          oResult.setText(myTxt);
                          refreshUnitTable();

                        }
                      }, error: function(jqXHR, textStatus, errorThrown) {
                        if (jqXHR.responseText == undefined) {
                          oResult.setText('undefined value from server');
                        } else {

                          oResult.setText(jqXHR.responseText);

                        }
                      }});

                    } else {
                      oResult.setText("This unit in "+status+" status, So this action not allowed");
                    }

                  },
                  holdUnit: function() {

                    // var reasonCodeDropBox =
                    // sap.ui.getCore().byId("ReasonCodeDB1");
                    var oResult = sap.ui.getCore().byId("serverResponseTV");

                    var status = unitModel.getProperty("Status",
                            selectedRowIndex);
                    if (status == "UNIT_STARTED") {

                      var data = {};
                      var reasonCodesName = reasonCodeDropBox.getValue();

                      console.log("Unit object=", unitModel);
                      var unitKey = unitModel.getProperty("UnitKey",
                              selectedRowIndex);
                      if (unitKey != null && unitKey != "") {
                        data.unitKeyParam = unitKey;
                        data.dateTimeParam = new Date().toDateString();
                        data.reasonCodesParam = reasonCodesName;
                        data.quantityParam = unitModel.getProperty(
                                "QtyStarted", selectedRowIndex);
                        data.logType = "Hold";
                        data.contextIdParam = CONTEXT_OBJECT.contextId;
                        data.sessionUserParam = sessionUserId;

                        console.log("Unit Hold data", data);
                        capaModel
                                .create(
                                        "/saveUnitHoldReleaseLog",
                                        data,
                                        null,

                                        // Dispay the response for the
                                        // action
                                        function(d, response) {
                                          if (typeof d === "undefined") {

                                            oResult
                                                    .setText("Server response undefined.Please check with Admin");
                                            console
                                                    .log(
                                                            "Inside undefined loop and error=",
                                                            response);
                                          } else {

                                            // alert('Server Response:'
                                            // + d);
                                            oResult.setText(d);
                                            /*
                                             * var reasonCodesModel = new
                                             * sap.ui.model.json.JSONModel();
                                             * $.get(capaService +
                                             * "/ReasonCodesDistinctView",
                                             * function(data) {
                                             * 
                                             * reasonCodesModel.setData({reasonCodesRows :
                                             * data});
                                             * sap.ui.getCore().setModel(reasonCodesModel,"reasonCodesModel");
                                             *  }, "json");
                                             */

                                          }
                                        },
                                        function(response) {
                                          oResult
                                                  .setText(errerMessage(response));
                                        });
                      } else {
                        oResult.setText("Please correct the input fields.");
                      }

                      var aUrl1 = 'com/atachi/base/core/services/unit.xsjs?';

                      aUrl1 = addURLParams(aUrl1, 'cmd', 'holdUnit');

                      aUrl1 = addURLParams(aUrl1, 'unitKey', unitModel
                              .getProperty("UnitStatusKey", selectedRowIndex));
                      aUrl1 = addURLParams(aUrl1, 'currentOperationName',
                              SHOPFLOOR_OPERATION_NAME);
                      aUrl1 = addURLParams(aUrl1, 'holdReason',
                              reasonCodeDropBox.getValue());
                      aUrl1 = addURLParams(aUrl1, 'qty', unitModel.getProperty(
                              "QtyStarted", selectedRowIndex));
                      aUrl1 = addURLParams(aUrl1, 'ESignature',
                              eSignUserTF.getValue());
                      // Transaction related parameters

                      aUrl1 = addURLParams(aUrl1, 'equipmentName',
                              CONTEXT_OBJECT.equipmentName);
                      aUrl1 = addURLParams(aUrl1, 'operationName',
                              CONTEXT_OBJECT.operationName);
                      aUrl1 = addURLParams(aUrl1, 'productionLine',
                              CONTEXT_OBJECT.productionLineName);
                      aUrl1 = addURLParams(aUrl1, 'workFlowName',
                              CONTEXT_OBJECT.workFlowName);
                      aUrl1 = addURLParams(aUrl1, 'factoryId',
                              CONTEXT_OBJECT.factoryName);
                      aUrl1 = addURLParams(aUrl1, 'employeeId', sessionUserId);

                      console.log("Request Url=" + aUrl1);

                      $.ajax({url: aUrl1, method: 'GET',

                      success: function(myTxt) {

                        if (myTxt == undefined) {
                          oResult.setText('undefined value from server');
                        } else {

                          oResult.setText(myTxt);
                          refreshUnitTable();

                        }
                      }, error: function(jqXHR, textStatus, errorThrown) {
                        if (jqXHR.responseText == undefined) {
                          oResult.setText('undefined value from server');
                        } else {

                          oResult.setText(jqXHR.responseText);

                        }
                      }});

                    } else {
                      oResult.setText("This unit in "+status+" status, So this action not allowed");
                    }
                  },unitComments:function(){
                	    var oResult 		 = sap.ui.getCore().byId("commentResponseId");                	
                	    var newcomments 	= sap.ui.getCore().byId("newcommentId");
                	    var newcommentssave  = newcomments.getValue();
                	    var existComment    = sap.ui.getCore().byId("existingcommentId"); 
                	    var contextId 	= CONTEXT_OBJECT.contextId;
                      var oTable 		= sap.ui.getCore().byId("UnitDetails");                      
                      var data 			= oTable.getModel();
                      var index 		= oTable.getContextByIndex(oTable.getSelectedIndex());
                      var unitNumber   	= data.getProperty("UnitNumber", index);
                      var unitKey =0;
                      var aUrl1         = 'com/atachi/base/core/services/unit.xsjs?';
                      $.get(capaService
                                      + "/getUnitKeyByUnitNumber(unitNumber='"
                                      + unitNumber + "')",
                              function(data) {
                                unitKey=data.d.results[0].UnitKey;
                    	  		if(newcommentssave.trim()!=null &&newcommentssave.trim()!="")
		                       {   
		                           aUrl1 = addURLParams(aUrl1, 'cmd', 'comments');
		                           aUrl1 = addURLParams(aUrl1, 'unitKey', unitKey);
		                           aUrl1 = addURLParams(aUrl1, 'comments',newcommentssave);
		                           aUrl1 = addURLParams(aUrl1, 'contextId',contextId);
		                           aUrl1 = addURLParams(aUrl1, 'CollectedAt',"UNIT PROCESSING");
		                           $.ajax({url: aUrl1, method: 'GET',
		                               success: function(myTxt) {
		                            	   if (myTxt == undefined) {		                            	     
		                                   oResult.setText('undefined value from server');
		                                 } else {	
		                                	console.log(myTxt);
		                                   var enteredcomment    = existComment.getValue();
		                                   var append=sessionUserId.toString()+":  "+newcommentssave+"    [creationtime:"+myTxt+"]"+"\n";
		                                   existComment.setValue(append+"\n"+enteredcomment);
		                                   oResult.setText("New Comments Sucessfully Saved");		                                	 
		                                    newcomments.setValue("");
		                                   }
		                               }, error: function(jqXHR, textStatus, errorThrown) {
		                                 if (jqXHR.responseText == undefined) {
		                                   oResult.setText('undefined value from server');
		                                 } else {
		                                   oResult.setText(jqXHR.responseText);
		                                 }
		                               }});
		                       }
		                       else
		                       {
		                    	   oResult.setText("Please Enter the Comments");
		                       }
                              });
  
                  },
                  releaseUnit: function() {

                    var oResult = sap.ui.getCore().byId("serverResponseTV");

                    var status = unitModel.getProperty("Status",
                            selectedRowIndex);
                    if (status == "UNIT_ON_HOLD") {

                      var data = {};
                      var reasonCodesName = reasonCodeDropBox.getValue();

                      console.log("Unit object=", unitModel);
                      var unitKey = unitModel.getProperty("UnitKey",
                              selectedRowIndex);
                      if (unitKey != null && unitKey != "") {
                        data.unitKeyParam = unitKey;
                        data.dateTimeParam = new Date().toDateString();
                        data.reasonCodesParam = reasonCodesName;
                        data.quantityParam = unitModel.getProperty(
                                "QtyStarted", selectedRowIndex);
                        data.logType = "Release";
                        data.contextIdParam = CONTEXT_OBJECT.contextId;
                        data.sessionUserParam = sessionUserId;

                        console.log("Unit Release data", data);
                        capaModel
                                .create(
                                        "/saveUnitHoldReleaseLog",
                                        data,
                                        null,

                                        // Dispay the response for the
                                        // action
                                        function(d, response) {
                                          if (typeof d === "undefined") {

                                            oResult
                                                    .setText("Server response undefined.Please check with Admin");
                                            console
                                                    .log(
                                                            "Inside undefined loop and error=",
                                                            response);
                                          } else {

                                            // alert('Server Response:'
                                            // + d);
                                            oResult.setText(d);
                                            /*
                                             * var reasonCodesModel = new
                                             * sap.ui.model.json.JSONModel();
                                             * $.get(capaService +
                                             * "/ReasonCodesDistinctView",
                                             * function(data) {
                                             * 
                                             * reasonCodesModel.setData({reasonCodesRows :
                                             * data});
                                             * sap.ui.getCore().setModel(reasonCodesModel,"reasonCodesModel");
                                             *  }, "json");
                                             */

                                          }
                                        },
                                        function(response) {
                                          oResult
                                                  .setText(errerMessage(response));
                                        });
                      } else {
                        oResult.setText("Please correct the input fields.");
                      }

                      var aUrl1 = 'com/atachi/base/core/services/unit.xsjs?';

                      aUrl1 = addURLParams(aUrl1, 'cmd', 'releaseUnit');

                      aUrl1 = addURLParams(aUrl1, 'unitKey', unitModel
                              .getProperty("UnitStatusKey", selectedRowIndex));
                      aUrl1 = addURLParams(aUrl1, 'currentOperationName',
                              SHOPFLOOR_OPERATION_NAME);
                      aUrl1 = addURLParams(aUrl1, 'releaseReason',
                              reasonCodeDropBox.getValue());
                      aUrl1 = addURLParams(aUrl1, 'ESignature',
                              eSignUserTF.getValue());
                      // Transaction related parameters

                      aUrl1 = addURLParams(aUrl1, 'equipmentName',
                              CONTEXT_OBJECT.equipmentName);
                      aUrl1 = addURLParams(aUrl1, 'operationName',
                              CONTEXT_OBJECT.operationName);
                      aUrl1 = addURLParams(aUrl1, 'productionLine',
                              CONTEXT_OBJECT.productionLineName);
                      aUrl1 = addURLParams(aUrl1, 'workFlowName',
                              CONTEXT_OBJECT.workFlowName);
                      aUrl1 = addURLParams(aUrl1, 'factoryId',
                              CONTEXT_OBJECT.factoryName);
                      aUrl1 = addURLParams(aUrl1, 'employeeId', sessionUserId);

                      console.log("Request Url=" + aUrl1);

                      $.ajax({url: aUrl1, method: 'GET',

                      success: function(myTxt) {

                        if (myTxt == undefined) {
                          oResult.setText('undefined value from server');
                        } else {

                          oResult.setText(myTxt);
                          refreshUnitTable();

                        }
                      }, error: function(jqXHR, textStatus, errorThrown) {
                        if (jqXHR.responseText == undefined) {
                          oResult.setText('undefined value from server');
                        } else {

                          oResult.setText(jqXHR.responseText);

                        }
                      }});

                    } else {
                      oResult.setText("This unit in "+status+" status, So this action not allowed");
                    }
                  },

                  scrapUnit: function() {
                    var oResult = sap.ui.getCore().byId("serverResponseTV");
                    var status = unitModel.getProperty("Status",
                            selectedRowIndex);
                    if (status == "UNIT_STARTED") {

                      var data = {};
                      var reasonCodesName = reasonCodeDropBox.getValue();

                      console.log("Unit object=", unitModel);
                      var unitKey = unitModel.getProperty("UnitKey",
                              selectedRowIndex);
                      if (unitKey != null && unitKey != "") {
                        data.unitKeyParam = unitKey;
                        data.dateTimeParam = new Date().toDateString();
                        data.reasonCodesParam = reasonCodesName;
                        data.quantityParam = unitModel.getProperty(
                                "QtyCreated", selectedRowIndex);
                        data.logType = "Scrap";
                        data.contextIdParam = CONTEXT_OBJECT.contextId;
                        data.sessionUserParam = sessionUserId;

                        console.log("Unit Scrap data", data);
                        capaModel
                                .create(
                                        "/saveUnitScrapLog",
                                        data,
                                        null,

                                        // Dispay the response for the
                                        // action
                                        function(d, response) {
                                          if (typeof d === "undefined") {

                                            oResult
                                                    .setText("Server response undefined.Please check with Admin");
                                            console
                                                    .log(
                                                            "Inside undefined loop and error=",
                                                            response);
                                          } else {

                                            // alert('Server Response:'
                                            // + d);
                                            oResult.setText(d);
                                            /*
                                             * var reasonCodesModel = new
                                             * sap.ui.model.json.JSONModel();
                                             * $.get(capaService +
                                             * "/ReasonCodesDistinctView",
                                             * function(data) {
                                             * 
                                             * reasonCodesModel.setData({reasonCodesRows :
                                             * data});
                                             * sap.ui.getCore().setModel(reasonCodesModel,"reasonCodesModel");
                                             *  }, "json");
                                             */

                                          }
                                        },
                                        function(response) {
                                          oResult
                                                  .setText(errerMessage(response));
                                        });
                      } else {
                        oResult.setText("Please correct the input fields.");
                      }

                      var aUrl1 = 'com/atachi/base/core/services/unit.xsjs?';

                      aUrl1 = addURLParams(aUrl1, 'cmd', 'scrapUnit');

                      aUrl1 = addURLParams(aUrl1, 'unitKey', unitModel
                              .getProperty("UnitStatusKey", selectedRowIndex));
                      aUrl1 = addURLParams(aUrl1, 'currentOperationName',
                              SHOPFLOOR_OPERATION_NAME);
                      aUrl1 = addURLParams(aUrl1, 'scarpReason',
                              reasonCodeDropBox.getValue());
                      aUrl1 = addURLParams(aUrl1, 'ESignature',
                              eSignUserTF.getValue());
                      // Transaction related parameters

                      aUrl1 = addURLParams(aUrl1, 'equipmentName',
                              CONTEXT_OBJECT.equipmentName);
                      aUrl1 = addURLParams(aUrl1, 'operationName',
                              CONTEXT_OBJECT.operationName);
                      aUrl1 = addURLParams(aUrl1, 'productionLine',
                              CONTEXT_OBJECT.productionLineName);
                      aUrl1 = addURLParams(aUrl1, 'workFlowName',
                              CONTEXT_OBJECT.workFlowName);
                      aUrl1 = addURLParams(aUrl1, 'factoryId',
                              CONTEXT_OBJECT.factoryName);
                      aUrl1 = addURLParams(aUrl1, 'employeeId', sessionUserId);

                      console.log("Request Url=" + aUrl1);

                      $.ajax({url: aUrl1, method: 'GET',

                      success: function(myTxt) {

                        if (myTxt == undefined) {
                          oResult.setText('undefined value from server');
                        } else {

                          oResult.setText(myTxt);
                          refreshUnitTable();

                        }
                      }, error: function(jqXHR, textStatus, errorThrown) {
                        if (jqXHR.responseText == undefined) {
                          oResult.setText('undefined value from server');
                        } else {

                          oResult.setText(jqXHR.responseText);

                        }
                      }});

                    } else {
                      oResult.setText("This unit in "+status+" status, So this action not allowed");
                    }

                  },

                });

function refreshUnitTable() {

  var unitTable = sap.ui.getCore().byId("UnitDetails");

  $.get(capaService + "/getUnitsByOperationName(operationNameParam='"
          + SHOPFLOOR_OPERATION_NAME + "')", function(data) {

    unitModel.setData({unitRows: data});

    unitTable.setModel(unitModel);
    unitTable.bindRows("/unitRows/d/results");
    console.log("Unit Table Refreshed");

  }, "json");
}

function addURLParams(url, paranName, paramValue) {
  url = url + paranName + '=' + paramValue + '&';

  return url;
}



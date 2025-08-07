sap.ui.controller("com.atachi.base.simulation.simulation_main", {
  createBom : function() 
  {   //Starting the controller
    var bomName    = "BOM";
    var enteredText = sap.ui.getCore().byId("enteredTextValue").getValue();
    var bomRevision= 1;
    var bomSource = "Sample_TestBOM";
    var aUrl = 'com/atachi/base/core/services/test.xsjs?';
    aUrl = addURLParams(aUrl, 'cmd', 'createBom');
    aUrl = addURLParams(aUrl, 'BomName', bomName);
    aUrl = addURLParams(aUrl, 'BomRevision', 1);
    aUrl = addURLParams(aUrl, 'BomSource', bomSource);
    var oResult = sap.ui.getCore().byId("serverResponseTV");
    for(var i=0;i<=parseInt(enteredText);i++){
    $.ajax({
      url : aUrl,
      method : 'GET',
      beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(myTxt) {
        if (myTxt == undefined) {
          oResult.setText('undefined value from server');
        } else {
          
          
          console.log("FinalValue"+myTxt);
          var finalvalue = myTxt.split(",");
          oResult.setText("  BomName:"+finalvalue[0]+"  BomItems:"+finalvalue[3]+","+finalvalue[4]+"  " +"\n"+
              "Parts:"+finalvalue[1]+","+finalvalue[2]+"\n"+"  orderKeys:"+finalvalue[5]+"  OrderItemKeys:"+finalvalue[6]+
              ","+finalvalue[7]+"  Units:"+finalvalue[8]+","+finalvalue[9]);
              //consumptionPlan(finalvalue[8],finalvalue[6],finalvalue[3],finalvalue[1],1,100);
              //consumptionPlan(finalvalue[9],finalvalue[7],finalvalue[4],finalvalue[2],1,100);
        }
      },
      error : function(jqXHR, textStatus, errorThrown) {
        if (jqXHR.responseText == undefined) {
          oResult.setText('undefined value from server');
        } else {
          oResult.setText(jqXHR.responseText);
        }
      } 
  });
    }
  },deleteBom:function(){
      var workOrder = sap.ui.getCore().byId("BomStatus").getValue(); 
     // console.log(BomName,BomRevision);
      var aUrl = 'com/atachi/base/core/services/test.xsjs?';
      var oResult = sap.ui.getCore().byId("serverResponseTV");  
      aUrl = addURLParams(aUrl, 'cmd', 'deleteBom');
      $.get(capaService+ "/workOrderselect(workOrderNameParam='"+ workOrder +"')",
              function(value){
                console.log("value",value);
                 var datavalues=value.d.results;
                 //var enteredText = sap.ui.getCore().byId("enteredTextValue").getValue();
                  for (var index = 0; index < datavalues.length; index++)
                  { 
                    aUrl = addURLParams(aUrl, 'UnitKey',      datavalues[index].UnitKey);
                    aUrl = addURLParams(aUrl, 'OrderItemKey', datavalues[index].OrderItemKey);
                    aUrl = addURLParams(aUrl, 'OrderKey',     datavalues[index].OrderKey);
                    aUrl = addURLParams(aUrl, 'PartName',     datavalues[index].PartName);
                    aUrl = addURLParams(aUrl, 'PartRevision', datavalues[index].PartRevision);
                   // aUrl = addURLParams(aUrl, 'BomName',      BomName);
                   // aUrl = addURLParams(aUrl, 'BomRevision',  BomRevision);                  
                    $.ajax({
                      url : aUrl,
                      method : 'GET',
                      beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(myTxt) {
                        console.log("sample1");
                        if (myTxt == undefined) {
                          oResult.setText('undefined value from server');
                        } else {
                          console.log("FinalValue"+myTxt);
                          oResult.setText("FinalValue"+myTxt);
                        }
                      },
                      error : function(jqXHR, textStatus, errorThrown) {
                        console.log("FinalValue1");
                        if (jqXHR.responseText == undefined) {
                          oResult.setText('undefined value from server');
                        } else {
                          oResult.setText(jqXHR.responseText);
                        }
                      } 
                    });                 
                    
                  }
      });
      
      


       

      
      
  },getUnits:function(){
    var unitNumber = sap.ui.getCore().byId("partTypeComboValue").getValue();  
    console.log("sample"+unitNumber);
    var aUrl = 'com/atachi/base/core/services/test.xsjs?';
    aUrl = addURLParams(aUrl, 'cmd', 'getUnit');
    aUrl = addURLParams(aUrl, 'UnitKey', unitNumber);
    var oResult = sap.ui.getCore().byId("serverResponseTV");
    console.log("FinalValue1 bef");
    $.ajax({
      url : aUrl,
      method : 'GET',
      beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(myTxt) {
        console.log("sample1");
        if (myTxt == undefined) {
          oResult.setText('undefined value from server');
        } else {
          console.log("FinalValue"+myTxt);
          var finalvalue = myTxt.split(",")       
          //getBomitems(finalvalue[0],finalvalue[1],finalvalue[2],finalvalue[3])
          getBomitems();
          oResult.setText(finalvalue[0]+' , '+finalvalue[1]);
        }
      },
      error : function(jqXHR, textStatus, errorThrown) {
        console.log("FinalValue1");
        if (jqXHR.responseText == undefined) {
          oResult.setText('undefined value from server');
        } else {
          oResult.setText(jqXHR.responseText);
        }
      } 
    });
  },unitCheck:function(){
         console.log("inside");
        var unitNumber = sap.ui.getCore().byId("UnitStatus").getValue();
        var oResult = sap.ui.getCore().byId("serverResponseTV");
        var aUrl1 = 'com/atachi/base/core/services/test.xsjs?';     
        aUrl1 = addURLParams(aUrl1, 'cmd', 'startUnit');
        console.log(unitNumber);
        aUrl1 = addURLParams(aUrl1, 'UnitNumber', unitNumber);     
        $.ajax({url: aUrl1, method: 'GET',
        success: function(myTxt) {

          if (myTxt == undefined) {
            oResult.setText('undefined value from server');
          } else {

            oResult.setText(myTxt);
          }
        }, error: function(jqXHR, textStatus, errorThrown) {
          if (jqXHR.responseText == undefined) {
            oResult.setText('undefined value from server');
          } else {

            oResult.setText(jqXHR.responseText);
          }
        }});
  },multipleunitCheck:function(){
     var unitStatusModel        =  new sap.ui.model.json.JSONModel(); 
      $.get(capaService+ "/getUnitsvaluestarted",
        function(value){
           var datavalues=value.d.results;
           var enteredText = sap.ui.getCore().byId("enteredTextValue").getValue();
            for (var index = 0; index < parseInt(enteredText); index++)
            {
         var unitNumber = datavalues[index].UnitKey;
        console.log("unitNumber"+unitNumber);
        var oResult = sap.ui.getCore().byId("serverResponseTV");
        var aUrl1 = 'com/atachi/base/core/services/test.xsjs?';     
        aUrl1 = addURLParams(aUrl1, 'cmd', 'startUnitwithFailure');
        aUrl1 = addURLParams(aUrl1, 'UnitNumber', unitNumber);     
        $.ajax({url: aUrl1, method: 'GET',
        success: function(myTxt) {

        if (myTxt == undefined) {
          oResult.setText('undefined value from server');
        } else {
          oResult.setText(index+"count"+myTxt);
        }
      }, error: function(jqXHR, textStatus, errorThrown) {
        if (jqXHR.responseText == undefined) {
          oResult.setText('undefined value from server');
        } else {

          oResult.setText(jqXHR.responseText);
        }
      }});   
            }
      },"json");
  }
  ,multipleunitCheckwithpass:function(){
     var unitStatusModel        =  new sap.ui.model.json.JSONModel(); 
      $.get(capaService+ "/getUnitsvaluestarted",
      function(value){
      var datavalues=value.d.results;
      var enteredText = sap.ui.getCore().byId("enteredTextValue").getValue();
       for (var index = 0; index < parseInt(enteredText); index++){       
         var unitNumber = datavalues[index].UnitKey;
        console.log("unitNumber"+unitNumber);
        var oResult = sap.ui.getCore().byId("serverResponseTV");
        var aUrl1 = 'com/atachi/base/core/services/test.xsjs?';     
        aUrl1 = addURLParams(aUrl1, 'cmd', 'startUnit');
        aUrl1 = addURLParams(aUrl1, 'UnitNumber', unitNumber);     
        $.ajax({url: aUrl1, method: 'GET',
        success: function(myTxt) {

       if (myTxt == undefined) {
         oResult.setText('undefined value from server');
       } else {
        oResult.setText(index+"count"+myTxt);
       }
     }, error: function(jqXHR, textStatus, errorThrown) {
       if (jqXHR.responseText == undefined) {
         oResult.setText('undefined value from server');
       } else {

         oResult.setText(jqXHR.responseText);
       }
     }});   
            }
      },"json");
  },updateConsumption:function(){
    
    var unitKey     =  "1000000372";
    var PartName    =  "CONPB012215_313";
    var BomItemName =  "BOMITEM2012215_313";
    var conModel    =  new sap.ui.model.json.JSONModel();
    $.get(capaService+ "/consumedQty(unitKeyParam='"+unitKey+ "',consumedPartParam='"+PartName+ "',bomItemNameParam='"+BomItemName+ "')",
    //$.get(capaService+ "/consumed",
        function(value){
      console.log("log",value);
        conModel.setData({consumptionRows : value});
        //unitStatusDataTable.setModel(conModel);
        //unitStatusDataTable.bindRows("/consumptionRows/d/results");
    },"json");
    /*  var oController = this;
      var oTable = sap.ui.getCore().byId("unitStatusDataTable");
      var data   = oTable.getModel();
      var index  = oTable.getContextByIndex(oTable.getSelectedIndex());
      var ConsumptionRecordKey=   data.getProperty("ConsumptionRecordKey",index);
      var PlannedQty           =  data.getProperty("PlannedQty",index);
      var ConsumedQty          =  data.getProperty("ConsumedQty",index);
      console.log("ConsumptionRecordKey"+ConsumptionRecordKey);
      console.log("PlannedQty"+PlannedQty);
      console.log("ConsumedQty"+ConsumedQty);
      var aUrl = 'com/atachi/base/core/services/test.xsjs?';    
      aUrl = addURLParams(aUrl, 'cmd', 'updateConsumption');
      aUrl = addURLParams(aUrl, 'ConsumptionRecordKey',  ConsumptionRecordKey);;
      aUrl = addURLParams(aUrl, 'PlannedQty',  PlannedQty);
      aUrl = addURLParams(aUrl, 'ConsumedQty', ConsumedQty);
      var oResult = sap.ui.getCore().byId("serverResponseTV");
      $.ajax({
          url : aUrl,
          method  : 'GET',
          beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(myTxt) {
            if (myTxt == undefined) {
              oResult.setText('undefined value from server');
            } else {
              oResult.setText(myTxt);
            }
          },
          error : function(jqXHR, textStatus, errorThrown) {
            if(jqXHR.responseText == undefined) {
              oResult.setText('undefined value from server');
            } else {
              oResult.setText(jqXHR.responseText);
            }
          }
      });*/
  },consumeData:function(){
    var oController  = this;
    var conModel        =  new sap.ui.model.json.JSONModel();
    var unitNumberTF = sap.ui.getCore().byId("unitNumberTF").getValue();
    var partNumberTF = sap.ui.getCore().byId("partNumberTF").getValue();
    var quantityTF   = sap.ui.getCore().byId("quantityTF").getValue();  
    
      if(unitNumberTF!=null&&partNumberTF!=null&&quantityTF!=null&&unitNumberTF!=""&&partNumberTF!=""&&quantityTF!=""){
    var partRevision = 1;
    

    $.get(capaService+ "/updateconsumeRecords(unitNameParam='"+unitNumberTF+ "',partNameParam='"+partNumberTF+ "')",
        function(value){    
          console.log("ss",value)
        var unitKey       =value.d.results[0].UnitKey;      
          //var consumptionKey=value.d.results[0].ConsumptionRecordKey;
        var PlannedQty          = value.d.results[0].PlannedQty;
        var BomItemNumber       = value.d.results[0].BomItemName;
        var Sequence          = value.d.results[0].Sequence;
        $.get(capaService+ "/consumedQty(unitKeyParam='"+unitNumberTF+ "',consumedPartParam='"+partNumberTF+ "')",function(consumed){
          var consumedQty = parseInt(consumed.d.results[0].ConsumedQty)+parseInt(quantityTF);
          if(consumedQty>PlannedQty)
          {
            sap.ui.commons.MessageBox.alert("Please enter valid Quantity!");
          }
          else
          {         
            var aUrl = 'com/atachi/base/core/services/test.xsjs?';    
            aUrl = addURLParams(aUrl, 'cmd'         , 'ConsumeRecord');
            aUrl = addURLParams(aUrl, 'unitNumberTF',  unitKey);
            aUrl = addURLParams(aUrl, 'PlannedQty'  ,  PlannedQty);
            aUrl = addURLParams(aUrl, 'BomItemNumber', BomItemNumber);
            aUrl = addURLParams(aUrl, 'Sequence'  ,  Sequence);     
            aUrl = addURLParams(aUrl, 'partNumberTF',  partNumberTF);
            aUrl = addURLParams(aUrl, 'quantityTF'  ,  quantityTF);
            var oResult = sap.ui.getCore().byId("serverResponseTV");
            $.ajax({
                url : aUrl,
                method  : 'GET',
                beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(myTxt) {
                  if (myTxt == undefined) {
                    oResult.setText('undefined value from server');
                  } else {
                    oResult.setText(myTxt);
                    var oTable         =  sap.ui.getCore().byId("consumptionStatusTable");
                    var aUrl2 = 'com/atachi/base/core/services/test.xsjs?';   
                    aUrl2 = addURLParams(aUrl2, 'cmd',   'getContextqty');
                    aUrl2 = addURLParams(aUrl2, 'UnitKey', parseInt(unitKey));
                    aUrl2 = addURLParams(aUrl2, 'partName',  partNumberTF);             
                    $.ajax({
                      url : aUrl2,
                      method : 'GET',
                      beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(myTxt) {
                        if (myTxt == undefined) {
                          oResult.setText('undefined value from server');
                        } else {
                          console.log("return value",myTxt);
                          conModel.setData({contextRows:myTxt});
                          oTable.setModel(conModel);
                          oTable.bindRows("/contextRows/entries");                        
                          sap.ui.getCore().byId("unitNumberTF").setValue("");
                          sap.ui.getCore().byId("partNumberTF").setValue("");
                          sap.ui.getCore().byId("quantityTF").setValue(""); 
                          
                        }
                      },
                      error : function(jqXHR, textStatus, errorThrown) {
                        if (jqXHR.responseText == undefined) {
                          oResult.setText('undefined value from server');
                        } else {
                          
                          oResult.setText(jqXHR.responseText);
                        }
                      }
                    });
                    }
                },
                error : function(jqXHR, textStatus, errorThrown) {
                  if(jqXHR.responseText == undefined) {
                    oResult.setText('undefined value from server');
                  } else {
                    oResult.setText(jqXHR.responseText);
                  }
                }
            });
            //unitStatusDataTable.setModel(conModel);
            //unitStatusDataTable.bindRows("/consumptionRows/d/results");
          
          }
          
        });
    },"json");
        
      }
    else
    {
       sap.ui.commons.MessageBox.alert("Please enter all the field!");
    }

  },onRowSelect:function(){
    
    var conModel        =  new sap.ui.model.json.JSONModel();
    var unitStatusDataTable  =  sap.ui.getCore().byId("unitStatusDataTable");
    unitStatusDataTable.destroyNoData();
    unitStatusDataTable.clearSelection();
    var oTable         =  sap.ui.getCore().byId("consumptionStatusTable");
    var data             =  oTable.getModel();
    var index          =  oTable.getContextByIndex(oTable.getSelectedIndex());
    var unitKey        =  data.getProperty("UnitKey",index);
    var BomItemName          =  data.getProperty("BomItemName",index);
    var PartName             =  data.getProperty("PartName",index);
    $.get(capaService+ "/consumedUpdatedRecords(unitKeyParam='"+unitKey+ "',consumedPartParam='"+PartName+ "',bomItemNameParam='"+BomItemName+ "')",
        function(value){
      console.log("log",value);
        conModel.setData({consumptionRows : value});
        unitStatusDataTable.setModel(conModel);
        unitStatusDataTable.bindRows("/consumptionRows/d/results");
    },"json");
  },getContextvalue:function()
  {
      var aUrl2 = 'com/atachi/base/core/services/test.xsjs?';
      //var oResult = sap.ui.getCore().byId("serverResponseTV");
      var unitKey = sap.ui.getCore().byId("partTypeComboValue").getValue();
      var contextStatusTable   =  sap.ui.getCore().byId("consumptionStatusTable");
      console.log("s"+unitKey);
      contextDetailsModel=new sap.ui.model.json.JSONModel();
      aUrl2 = addURLParams(aUrl2, 'cmd', 'getContextqty');
      aUrl2 = addURLParams(aUrl2, 'UnitKey', parseInt(unitKey));
      
      $.ajax({
        url : aUrl2,
        method : 'GET',
        beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(myTxt) {
          if (myTxt == undefined) {
            oResult.setText('undefined value from server');
          } else {
            console.log("return value",myTxt);
            contextDetailsModel.setData({contextRows:myTxt});
            contextStatusTable.setModel(contextDetailsModel);
            contextStatusTable.bindRows("/contextRows/entries");
          }
        },
        error : function(jqXHR, textStatus, errorThrown) {
          if (jqXHR.responseText == undefined) {
            oResult.setText('undefined value from server');
          } else {
            
            oResult.setText(jqXHR.responseText);
          }
        }
      });
  }, onChangeUnitNumber:function(){
      var oModel        =  new sap.ui.model.json.JSONModel();
      //unitStatusDataTable.destroyNoData();
      console.log("sd");
      var consumptionStatusDataTable   = sap.ui.getCore().byId("consumptionStatusTable");
      //unitStatusDataTable.clearSelection();
      consumptionStatusDataTable.destroyNoData();
      consumptionStatusDataTable.clearSelection();

      var partTypeCombo =   sap.ui.getCore().byId("unitNumberTF").getValue();   
      $.get(capaService+ "/consumeRecords(unitKeyParam='"+partTypeCombo+ "')",
        function(value){
          var unitKey  = value.d.results[0].UnitKey;
          
        var aUrl2 = 'com/atachi/base/core/services/test.xsjs?';   
        aUrl2 = addURLParams(aUrl2, 'cmd',   'getContextqty');
        aUrl2 = addURLParams(aUrl2, 'UnitKey', parseInt(unitKey));
        //aUrl2 = addURLParams(aUrl2, 'partName',  partNumberTF);             
        $.ajax({
          url : aUrl2,
          method : 'GET',
          beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(myTxt) {
            if (myTxt == undefined) {
              oResult.setText('undefined value from server');
            } else {
              console.log("return value",myTxt);
              oModel.setData({contextRows:myTxt});
              consumptionStatusDataTable.setModel(oModel);
              consumptionStatusDataTable.bindRows("/contextRows/entries");
            }
          },
          error : function(jqXHR, textStatus, errorThrown) {
            if (jqXHR.responseText == undefined) {
              oResult.setText('undefined value from server');
            } else {
              
              oResult.setText(jqXHR.responseText);
            }
          }
        });
          
    },"json");
  },getSapRecords:function(){ 
    var unitStatusDataTable   = sap.ui.getCore().byId("sapStatusDataTable");
    var oModel        =  new sap.ui.model.json.JSONModel();
    $.get(capaService+ "/sapConsumedRecords",
        function(value){
    console.log("value",value);
    oModel.setData({consumptionRows : value});
    unitStatusDataTable.setModel(oModel);
    unitStatusDataTable.bindRows("/consumptionRows/d/results"); 
    },"json");

  },getSapRecordsforUnits:function(){ 
    var unitStatusDataTable   = sap.ui.getCore().byId("sapStatusDataTableforUnit");
    var oModel            = new sap.ui.model.json.JSONModel();
    $.get(capaService+ "/sapUnitRecords",function(value){
    oModel.setData({consumptionRows : value});
    unitStatusDataTable.setModel(oModel);
    unitStatusDataTable.bindRows("/consumptionRows/d/results"); 
    },"json");

  },updateSapRecordsforUnits:function()
  {
    var unitStatusDataTable  = sap.ui.getCore().byId("sapStatusDataTableforUnit");  
    var data             =  unitStatusDataTable.getModel();
    var index          =  unitStatusDataTable.getContextByIndex(unitStatusDataTable.getSelectedIndex());
    var LogId        =  data.getProperty("UnitLogId",index);
    var oModel             =  new sap.ui.model.json.JSONModel();  
    var aUrl2 = 'com/atachi/base/core/services/test.xsjs?';   
    aUrl2 = addURLParams(aUrl2, 'cmd',   'updateSapRecordsforUnits');
    aUrl2 = addURLParams(aUrl2, 'UnitLogId',   LogId);
    $.ajax({
      url : aUrl2,
      method : 'GET',
      beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(myTxt) {
        if (myTxt == undefined) {
          oResult.setText('undefined value from server');
        } else {
          console.log("return value",myTxt);      
        }
      },
      error : function(jqXHR, textStatus, errorThrown) {
        if (jqXHR.responseText == undefined) {
          oResult.setText('undefined value from server');
        } else {
          
          oResult.setText(jqXHR.responseText);
        }
      }
    });
  }
  ,updateSapRecords:function()
  {
    var unitStatusDataTable  = sap.ui.getCore().byId("sapStatusDataTable"); 
    var data             =  unitStatusDataTable.getModel();
    var index          =  unitStatusDataTable.getContextByIndex(unitStatusDataTable.getSelectedIndex());
    var LogId        =  data.getProperty("LogId",index);
    var oModel             =  new sap.ui.model.json.JSONModel();  
    var aUrl2 = 'com/atachi/base/core/services/test.xsjs?';   
    aUrl2 = addURLParams(aUrl2, 'cmd',   'updateSapRecords');
    aUrl2 = addURLParams(aUrl2, 'LogId',   LogId);
    $.ajax({
      url : aUrl2,
      method : 'GET',
      beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(myTxt) {
        if (myTxt == undefined) {
          oResult.setText('undefined value from server');
        } else {
          console.log("return value",myTxt);      
        }
      },
      error : function(jqXHR, textStatus, errorThrown) {
        if (jqXHR.responseText == undefined) {
          oResult.setText('undefined value from server');
        } else {
          
          oResult.setText(jqXHR.responseText);
        }
      }
    });
  }


  //End the controller
  });
  function addURLParams(url, paranName, paramValue) {
    url = url + paranName + '=' + paramValue + '&';
    return url;
  }
  function consumptionPlan(unitNumber,OrderItemKey,BomItemName,PartName,PartRevision,PlannedQty)
  {
  var aUrl = 'com/atachi/base/core/services/test.xsjs?';
  aUrl = addURLParams(aUrl, 'cmd', 'createConsumptionPlan');
  aUrl = addURLParams(aUrl, 'UnitKey',      unitNumber);
  aUrl = addURLParams(aUrl, 'OrderItemKey', OrderItemKey);
  aUrl = addURLParams(aUrl, 'BomItemName',  BomItemName);
  aUrl = addURLParams(aUrl, 'PartName',     PartName);
  aUrl = addURLParams(aUrl, 'PartRevision', PartRevision);
  aUrl = addURLParams(aUrl, 'PlannedQty',   PlannedQty);                
  var oResult = sap.ui.getCore().byId("serverResponseTV");
  $.ajax({
    url : aUrl,
    method : 'GET',
    beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(myTxt) {
      if (myTxt == undefined) {
        oResult.setText('undefined value from server');
      } else {
          console.log("unitNumber"+unitNumber);
          oResult.setText(myTxt);
      }
    },
    error : function(jqXHR, textStatus, errorThrown) {
      if (jqXHR.responseText == undefined) {
        oResult.setText('undefined value from server');
      } else {
        oResult.setText(jqXHR.responseText);
      }
    }
  }); 
  }

  function getBomitems()
  { 
    var itemArray=[];   
    var consumptionStatusTable = sap.ui.getCore().byId("consumptionStatusTable");
    var oModel = new sap.ui.model.json.JSONModel();  
    var oModel1 = new sap.ui.model.json.JSONModel();  
    var unitNumber = sap.ui.getCore().byId("partTypeComboValue").getValue();
    var WorkflowStepName,BomName,BomRevision,ExpirationDate,OrderItemNumber,PartDescription,PartName,PartRevision,UnitNumber,OrderItemKey;
    var BomItemName,PlannedQty,Sequence,Level,WorkflowName,WorkflowStepName;
    $.get(capaService+ "/getunitforconsumption(unitKey='"+unitNumber+ "')",
        function(data){
        console.log("s");
                  var datavalues=data.d.results;
            for (var index = 0; datavalues.length > index; index++)
            {
              BomName = datavalues[index].BomName;
              BomRevision = datavalues[index].BomRevision;
              ExpirationDate = datavalues[index].ExpirationDate;
              OrderItemNumber = datavalues[index].OrderItemNumber;
              PartDescription = datavalues[index].PartDescription;            
              UnitNumber = datavalues[index].UnitNumber;
              OrderItemKey = datavalues[index].OrderItemKey;        
              $.get(capaService+ "/ConBomItemView(BomNameParam='"+ BomName + "',BomRevisionParam='"+ BomRevision + "')",
              function(value){
                console.log("inside1",value);
                var bomresults=value.d.results;
                for(var i = 0; bomresults.length > i; i++){
                  
                  PartName     = bomresults[i].PartName;
                  PartRevision = bomresults[i].PartRevision;
                  BomItemName  = bomresults[i].BomItemName;
                  PlannedQty   = bomresults[i].PlannedQty;
                  Sequence     = bomresults[i].Sequence;
                  Level        = bomresults[i].Level;
                  WorkflowName = bomresults[i].WorkflowName;
                  WorkflowStepName = bomresults[i].WorkflowStepName;
                  var message = {'UnitKey':unitNumber,'UnitNumber':UnitNumber,'OrderItemNumber':OrderItemNumber,'BomName':BomName,'BomItemName':BomItemName,'PlannedQty':PlannedQty,'Sequence' : Sequence,'Level' : Level,'WorkflowName':WorkflowName,'WorkflowStepName':WorkflowStepName,'PartName':PartName,'ExpirationDate':ExpirationDate};
                                  
                  var aUrl = 'com/atachi/base/core/services/test.xsjs?';
                  aUrl = addURLParams(aUrl, 'cmd', 'createConsumptionPlan');
                    aUrl = addURLParams(aUrl, 'UnitKey',      unitNumber);
                  aUrl = addURLParams(aUrl, 'OrderItemKey', OrderItemKey);
                  aUrl = addURLParams(aUrl, 'BomItemName',  BomItemName);
                  aUrl = addURLParams(aUrl, 'PartName',     PartName);
                  aUrl = addURLParams(aUrl, 'PartRevision', PartRevision);
                  aUrl = addURLParams(aUrl, 'PlannedQty',   PlannedQty);                
                  var oResult = sap.ui.getCore().byId("serverResponseTV");
                  $.ajax({
                    url : aUrl,
                    method : 'GET',
                    beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(myTxt) {
                      if (myTxt == undefined) {
                        oResult.setText('undefined value from server');
                      } else {
                        //console.log("FinalValue"+myTxt);
                        
                        // var oModel         =  new sap.ui.model.json.JSONModel();
                          //unitStatusDataTable.destroyNoData();
                        //  unitStatusDataTable.clearSelection();
                    
                          //consumptionStatusDataTable.destroyNoData();
                          //consumptionStatusDataTable.clearSelection();
                      
                        /*itemArray.push(message);              
                        oModel.setData({modelData: itemArray});
                        consumptionStatusTable.setModel(oModel);
                        consumptionStatusTable.bindRows("/modelData");*/
                        
                        console.log("unitNumber"+unitNumber);
                          $.get(capaService+ "/consumedRecords(unitKeyParam='"+unitNumber+"')",
                              function(value){
                                oModel1.setData({consumptionRows : value});
                                consumptionStatusTable.setModel(oModel1);
                                consumptionStatusTable.bindRows("/consumptionRows/d/results");
                          },"json");
                        
                        oResult.setText(myTxt);
                      }
                    },
                    error : function(jqXHR, textStatus, errorThrown) {
                      if (jqXHR.responseText == undefined) {
                        oResult.setText('undefined value from server');
                      } else {
                        oResult.setText(jqXHR.responseText);
                      }
                    }
                  });               
          
                }
                
              },"json");
            }
    }, "json");   
    
  }

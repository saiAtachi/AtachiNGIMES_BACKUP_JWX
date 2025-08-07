sap.ui.jsview("com.atachi.base.shopfloor.Bottle Breakage", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.Bottle Breakage";
    },
    createContent: function(oController) {
    	var tableData=[];
        var layoutUnit = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1085px',
            columns: 4,
            widths: ['175px', '175px', '175px', '175px']
        });
        var TextMain = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 3,
            widths: ['260px', '530px', '260px'],
        });
        var Countdisplay = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 5,
            widths: ['252px', '200px', '166px', '200px', '252px']
        });
        var Tablelayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 3,
            widths: ['150px', '770px', '150px']
        });
        var heading = new sap.ui.commons.TextView({
            text: "BOTTLE INSPECTION DASHBOARD",
            wrapping: false,
            textAlign: sap.ui.core.TextAlign.Center,
            design: sap.ui.commons.TextViewDesign.H1
        }).addStyleClass("lablemainSmall23-text");
        var failCount = new sap.ui.commons.Label({
            text: "",
        });
        failCount.setText("Fail Count is: ");
        failCount.setDesign(sap.ui.commons.LabelDesign.Bold);
        failCount.addStyleClass("lablesubred-text");
        var passCount = new sap.ui.commons.Label({
            text: "",
        });
        passCount.setText("Pass Count is: ");
        passCount.setDesign(sap.ui.commons.LabelDesign.Bold);
        passCount.addStyleClass("lablesub-text");
        var tableMLC = new sap.ui.commons.layout.MatrixLayoutCell({
            width: '1070px',
            widths: ['200px', '670px', '200px']
        });
        var bbTable = new sap.ui.table.DataTable({
            title: "Bottle Inspection History",
            visibleRowCount: 7,
            width: '700px',
            height: '600px',
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: false
        });
        tableMLC.addContent(bbTable);
        var emptyCell = new sap.ui.commons.layout.MatrixLayoutCell();
        var imageCell1 = new sap.ui.commons.layout.MatrixLayoutCell();
        var oImg1 = new sap.ui.commons.Image({});
        //oImg1.setSrc("images/Pepsimodifiedlogo2.png");
        oImg1.setSrc("images/CC.png");
        imageCell1.removeAllContent();
        imageCell1.addContent(oImg1);
        var imageCell = new sap.ui.commons.layout.MatrixLayoutCell();
        var oImg = new sap.ui.commons.Image({});
        oImg.setSrc("images/logo1234.png");
        imageCell.removeAllContent();
        imageCell.addContent(oImg);
        var hiddenButton = new sap.ui.commons.Button({
            enabled: false,
            press: function() {}
        })
        var exportToExcel = new sap.ui.commons.Button({
            text:"ExportTOExcel",
            press: function() {
                var csvText = generateTableCSV(bbTable,tableData);
            	//var csvText = getCSVData(tableData);
               // var oLink  = createDownloadLink(csvText);
                console.log(csvText);
                var link =document.createElement("a");
                var uri = 'data:text/csv;charset=utf-8,' + escape(csvText);
                link.href= uri;

                      // set the visibility hidden so it will not effect on your web layout

                link.style= "visibility:hidden";

                link.download= "Uday.csv";

         // this part will append the anchor tag and remove it after automatic

           // click

                      document.body.appendChild(link);

                      link.click();

                      document.body.removeChild(link);
            }
        })
       
        
        

        var bbCols = {
            "cols": [{
                "ColumnName": "IndexValue",
                "BindingAttribute": "IndexValue",
                "width": "75px"
            }, {
                "ColumnName": "Status",
                "BindingAttribute": "Status",
                "width": "100px"
            }, {
                "ColumnName": "Date Time",
                "BindingAttribute": "Date",
                "width": "120px"
            }]
        };
        
        function createDownloadLink(b64text) {

        	  var oLink = new sap.ui.commons.Link("linkExportCsv", {

        	  text: 'Download as CSV',

        	  href: 'data:application/csv;charset=utf-8;base64,' + (Base64.encode(b64text))

        	  });

        	  initDownloadAttr('FileName-Example.csv');

        	  return oLink;

        	}
        function initDownloadAttr() {

        	  if ($( "#linkExportCsv" ).length > 0) {

        	  $( "#linkExportCsv" ).attr('download', 'filename.csv');

        	  } else {

        	  setTimeout(initDownloadAttr, 1000);

        	  }

        	}
        
        function getCSVData(arrData){
        	var CSV = "";
        	for (var i = 0; i <arrData.length; i++) {

                var row = "";

              row+= '"'+ arrData[i].name + '","' + arrData[i].short +'",';

              row.slice(0,row.length - 1);

                CSV+= row + '\r\n';

         }

         if (CSV == "") {

           alert("Invalid data");

                return false;

         }
         return CSV
        }
        
        
        function generateTableCSV(table, jsonData) {

        	  var info = '';

        	  for (var i =0; i<table.getColumns().length; i++) {

        	 // info+= encodeURIComponent(table.getColumns()[i].getLabel().getText()) + ';';
        		  info+= '"'+table.getColumns()[i].getLabel().getText() +'",';

        	  }

        	  info += '\r\n';

        	  if (jsonData.length != undefined) {

        	  for (var j=0; j<jsonData.length; j++) {

        	  for (var i =0; i<table.getColumns().length; i++) {

        	  if (table.getColumns()[i].getTemplate() != undefined && table.getColumns()[i].getTemplate().getBinding('text') != undefined) {

        	  var valor = eval('jsonData[j].'+table.getColumns()[i].getTemplate().getBinding('text').sPath);

        	  info+= '"'+valor+'",';

        	  } else if (table.getColumns()[i].getTemplate() != undefined && table.getColumns()[i].getTemplate().getBinding('value') != undefined) {

        	  var valor = eval('jsonData[j].'+table.getColumns()[i].getTemplate().getBinding('value').sPath);

        	  info+= '"'+valor+'",';

        	  } else

        	  info+= ',';

        	  }

        	  info += '\r\n';

        	  }

        	  } else {

        	  $.each(jsonData, function(key,value){

        	  for (var i =0; i<table.getColumns().length; i++) {

        	  if (table.getColumns()[i].getTemplate() != undefined && table.getColumns()[i].getTemplate().getBinding('text') != undefined) {

        	  var valor = eval('jsonData[j].'+table.getColumns()[i].getTemplate().getBinding('text').sPath);

        	  info+= '"'+valor+'",';

        	  } else if (table.getColumns()[i].getTemplate() != undefined && table.getColumns()[i].getTemplate().getBinding('value') != undefined) {

        	  var valor = eval('jsonData[j].'+table.getColumns()[i].getTemplate().getBinding('value').sPath);

        	  info+= '"'+valor+'",';

        	  } else

        	  info+= ',';

        	  }

        	  info += '\r\n';

        	  });

        	  }

        	  return info;

        	}
        
        function loadData() {
                var bbModel = new sap.ui.model.json.JSONModel();
                var viewData = {};
                viewData.EntityName = "Pepsi";
                viewData.schemaName = schemaPackName;
                viewData.cdsName = cdsName;
                viewData.TimeZone = [{
                    ColumnName: "PepsiDate"
                }];
                viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
                viewData.OrderBy = [{
                    ColumnName: "IndexValue",
                    Desc: true
                }];
                viewData.Limit = 50;
                $.ajax({
                    type: "POST",
                    url: "/" + schemaPackName + "/xsds/designer/SelectByQueryService.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(viewData),
                    dataType: "json",
                    async:false,
                    beforeSend: function(data) {
                        sap.ui.core.BusyIndicator.show(0);
                    },
                    complete: function(data) {
                        sap.ui.core.BusyIndicator.hide();
                    },
                    success: function(respo) {
                        console.log(respo);
                        tableData = respo;
                        bbModel.setData({
                            rowvalue: respo,
                            bbCols: bbCols
                        });
                        bbTable.setModel(bbModel);
                        bbTable.bindAggregation("columns", "/bbCols/cols", function(sId, oContext) {
                            var textTV = new sap.ui.commons.TextView();
                            var bindString = oContext.getProperty("BindingAttribute");
                            var bindwidth = oContext.getProperty("width");
                            return new sap.ui.table.Column(sId, {
                                label: "{ColumnName}",
                                template: textTV.bindText(bindString),
                                width: bindwidth,
                                sortProperty: bindString,
                                filterProperty: bindString
                            });
                        });
                        bbTable.bindRows("/rowvalue");
                        getPassCount();
                        getFailCount();
                    }
                });
            }
            //setTimeout(callLoad,800);
            // var myVar = setInterval(callLoad, 30000);
        function callLoad() {
            loadData();
            getPassCount();
            getFailCount();
        }

        function getPassCount() {
            var viewData = {};
            viewData.EntityName = "Pepsi";
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            viewData.status = "PASS";
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/shopfloor/pepsi.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(respo) {
                    console.log(respo);
                    passCount.setText("Pass Count is: " + respo[0]["count"]);
                }
            });
        }

        function getFailCount() {
            var viewData = {};
            viewData.EntityName = "Pepsi";
            viewData.schemaName = schemaPackName;
            viewData.cdsName = cdsName;
            viewData.status = "FAIL";
            $.ajax({
                type: "POST",
                url: "/" + schemaPackName + "/xsds/shopfloor/pepsi.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                beforeSend: function(data) {
                    sap.ui.core.BusyIndicator.show(0);
                },
                complete: function(data) {
                    sap.ui.core.BusyIndicator.hide();
                },
                success: function(respo) {
                    console.log(respo);
                    failCount.setText("Fail Count is: " + respo[0]["count"]);
                }
            });
        }
        loadData();
        hiddenButton.setVisible(false);
        TextMain.createRow(imageCell, heading, imageCell1);
        TextMain.createRow(" ");
        Countdisplay.createRow(" ");
        Countdisplay.createRow(" ", passCount, " ", failCount, " ");
        Countdisplay.createRow(" ");
        Tablelayout.createRow(" ",exportToExcel);
        Tablelayout.createRow(" ", bbTable, " ");
        Tablelayout.createRow(" ");
        Tablelayout.createRow(" ");
        var innerLayoutcell = new sap.ui.commons.layout.MatrixLayoutCell();
        innerLayoutcell.setColSpan(5);
        var mainconsumptionPanel = new sap.ui.commons.Panel();
        mainconsumptionPanel.setTitle(new sap.ui.core.Title({
            text: " ",
            width: "100%",
            height: '300%'
        }));
        mainconsumptionPanel.addContent(TextMain);
        mainconsumptionPanel.addContent(Countdisplay);
        mainconsumptionPanel.addContent(Tablelayout);
        innerLayoutcell.addContent(mainconsumptionPanel);
        layoutUnit.createRow(innerLayoutcell);
        return layoutUnit;
    }
});
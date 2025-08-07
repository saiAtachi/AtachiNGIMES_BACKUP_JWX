sap.ui.jsview("com.atachi.base.shopfloor.EnergyManagement", {
    getControllerName: function() {
        return "com.atachi.base.shopfloor.EnergyManagement";
    },
    createContent: function(oController) {
        var HumidityTable = null;
        var HumidityTableModel = null;
        var PulseTable = null;
        var PulseTableModel = null;
        var EnergyLabel = null;
        var GasLabel = null;
        var OilLabel = null;
        var AirLabel = null;
        var HumidityLabel9 = null;
        TotalEnergy();
        TotalCount();
       // Reset();
        //EnergyEmail();
        setInterval(function() {
            TotalEnergy();
            TotalCount();
        }, 5000);
        var layout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1085px',
            columns: 4,
            widths: ['175px', '175px', '175px', '175px']
        });
        var subbuttonlayoutinner = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 9,
            widths: ['10px','255px','10px', '255px','10px', '255px','10px', '255px','10px']
        });
        var subbuttonlayoutinner2 = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 9,
            widths: ['10px','255px','10px', '255px','10px', '255px','10px', '255px','10px']
        });
        var subsubbuttonlayoutinner = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 9,
            widths: ['10px','255px','10px', '255px','10px', '255px','10px', '255px','10px']
        });
        var buttonlayoutinner = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 11,
            widths: ['7px', '205px', '7px', '205px', '7px', '205px', '7px', '205px', '7px', '205px', '7px']
        });
        var energylayoutinner = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 11,
            widths: ['50px', '120px', '125px', '90px', '125px', '80px', '125px', '80px', '125px', '80px', '70px']
        });
        var Labelinner = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 11,
            widths: ['50px', '120px', '125px', '90px', '125px', '80px', '125px', '80px', '125px', '80px', '70px']
        });
        var subLabelinnercount = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 7,
            widths: ['60px', '130px', '135px', '140px', '115px', '184px', '208px']
        });
        var subLabelinnercount1 = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 8,
            widths: ['70px', '140px', '105px', '140px', '95px', '144px', '105px', '173px']
        });
        var subLabelinnercount2 = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 8,
            widths: ['80px', '140px', '105px', '140px', '95px', '144px', '105px', '173px']
        });
        var TextMain = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 3,
            widths: ['370px', '470px', '230px']
        });
        var subTextMain = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 3,
            widths: ['380px', '460px', '230px']
        });
        var subsubTextMain = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '1070px',
            columns: 3,
            widths: ['380px', '460px', '220px']
        });
        var HumidityTablelayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '500px',
            columns: 3,
            widths: ['60px', '880px', '130px']
        });
        /* var HumidityTablelayout1 = new sap.ui.commons.layout.MatrixLayout({
	            layoutFixed: true,
	            width: '500px',
	            columns: 3,
	            widths: ['130px','810px','130px']
			});
		var PulseTablelayout = new sap.ui.commons.layout.MatrixLayout({
            layoutFixed: true,
            width: '500px',
            columns: 3,
            widths: ['60px','890px','130px']
		});
		*/
        imageCell = new sap.ui.commons.layout.MatrixLayoutCell();
        var oImg = new sap.ui.commons.Image({});
        oImg.setSrc("images/sri-krishnalogo.png");
        imageCell.removeAllContent();
        imageCell.addContent(oImg);
        imageCell1 = new sap.ui.commons.layout.MatrixLayoutCell();
        var oImg1 = new sap.ui.commons.Image({});
        oImg1.setSrc("images/logo1234.png");
        imageCell1.removeAllContent();
        imageCell1.addContent(oImg1);
        EnergyLabel = new sap.ui.commons.Label({
            text: "",
        });
        EnergyLabel.setDesign(sap.ui.commons.LabelDesign.Bold);
        EnergyLabel.addStyleClass("lablesubsub-text");
        SensorLabel = new sap.ui.commons.Label({
            text: "",
        });
        SensorLabel.setDesign(sap.ui.commons.LabelDesign.Bold);
        SensorLabel.addStyleClass("lablesubsub-text");
        GasLabel = new sap.ui.commons.Label({
            text: "",
        });
        GasLabel.setText("0" + " " + "Units" /*+data[0].StartDate*/ );
        GasLabel.setDesign(sap.ui.commons.LabelDesign.Bold);
        GasLabel.addStyleClass("lablesubsub-text");
        OilLabel = new sap.ui.commons.Label({
            text: "",
        });
        OilLabel.setText("0" + " " + "Units" /*+data[0].StartDate*/ );
        OilLabel.setDesign(sap.ui.commons.LabelDesign.Bold);
        OilLabel.addStyleClass("lablesubsub-text");
        AirLabel = new sap.ui.commons.Label({
            text: "",
        });
        AirLabel.setText("0" + " " + "Units" /*+data[0].StartDate*/ );
        AirLabel.setDesign(sap.ui.commons.LabelDesign.Bold);
        AirLabel.addStyleClass("lablesubsub-text");
        var MainTextView = new sap.ui.commons.TextView({
            text: "DASHBOARD ",
            //tooltip : "Energy",
            //wrapping : false,
            //width : "380px",
            textAlign: sap.ui.core.TextAlign.Center,
            //semanticColor : sap.ui.commons.TextViewColor.Positive,
            design: sap.ui.commons.TextViewDesign.H1
        }).addStyleClass("lablemain-text");
        var subTextView = new sap.ui.commons.TextView({
            text: "Electricity Machines",
            //tooltip : "Energy",
            //wrapping : false,
            //width : "380px",
            textAlign: sap.ui.core.TextAlign.Center,
            //semanticColor : sap.ui.commons.TextViewColor.Positive,
            design: sap.ui.commons.TextViewDesign.H1
        }).addStyleClass("lableheadsub-text");
        var GasTextView = new sap.ui.commons.TextView({
            text: "Gas Main Machines",
            //	tooltip : "Energy",
            //wrapping : false,
            //width : "380px",
            textAlign: sap.ui.core.TextAlign.Center,
            //semanticColor : sap.ui.commons.TextViewColor.Positive,
            design: sap.ui.commons.TextViewDesign.H1
        }).addStyleClass("lablegassub-text");
        var GaslhersubTextView = new sap.ui.commons.TextView({
            text: "Gas Lehr sub Machines",
            //	tooltip : "Energy",
            //	wrapping : false,
            //width : "380px",
            textAlign: sap.ui.core.TextAlign.Center,
            //semanticColor : sap.ui.commons.TextViewColor.Positive,
            design: sap.ui.commons.TextViewDesign.H1
        }).addStyleClass("lablegassub-text");
        var GasforsubTextView = new sap.ui.commons.TextView({
            text: "Gas Forhearth sub Machines",
            //	tooltip : "Energy",
            //	wrapping : false,
            //width : "380px",
            textAlign: sap.ui.core.TextAlign.Center,
            //semanticColor : sap.ui.commons.TextViewColor.Positive,
            design: sap.ui.commons.TextViewDesign.H1
        }).addStyleClass("lablegassub-text");
        var oilheadTextView = new sap.ui.commons.TextView({
            text: "Oil Machine",
            //	tooltip : "Energy",
            //	wrapping : false,
            //width : "380px",
            textAlign: sap.ui.core.TextAlign.Center,
            //semanticColor : sap.ui.commons.TextViewColor.Positive,
            design: sap.ui.commons.TextViewDesign.H1
        }).addStyleClass("lableoilsub-text");
        var sensorheadTextView = new sap.ui.commons.TextView({
            text: "Counting Locations ",
            //	tooltip : "Counting",
            //	wrapping : false,
            //width : "380px",
            textAlign: sap.ui.core.TextAlign.Center,
            //semanticColor : sap.ui.commons.TextViewColor.Positive,
            design: sap.ui.commons.TextViewDesign.H1
        }).addStyleClass("lablecountsub-text");
        var AirheadTextView = new sap.ui.commons.TextView({
            text: "Air Machines",
            ///tooltip : "Energy",
            //	wrapping : false,
            //width : "380px",
            textAlign: sap.ui.core.TextAlign.Center,
            //semanticColor : sap.ui.commons.TextViewColor.Positive,
            design: sap.ui.commons.TextViewDesign.H1
        }).addStyleClass("lableairsub-text");
        HumidityLabel1 = new sap.ui.commons.Label({
            text: "",
        });
        HumidityLabel1.setDesign(sap.ui.commons.LabelDesign.Bold);
        HumidityLabel1.addStyleClass("lablesubsub-text");
        HumidityLabel2 = new sap.ui.commons.Label({
            text: "",
        });
        HumidityLabel2.setDesign(sap.ui.commons.LabelDesign.Bold);
        HumidityLabel2.addStyleClass("lable1sub-text");
        HumidityLabel3 = new sap.ui.commons.Label({
            text: "",
        });
        HumidityLabel3.setDesign(sap.ui.commons.LabelDesign.Bold);
        HumidityLabel3.addStyleClass("lablesubsub1-text");
        HumidityLabel4 = new sap.ui.commons.Label({
            text: "",
        });
        HumidityLabel4.setDesign(sap.ui.commons.LabelDesign.Bold);
        HumidityLabel4.addStyleClass("lablesubsub1-text");
        HumidityLabel5 = new sap.ui.commons.Label({
            text: "",
        });
        HumidityLabel5.setDesign(sap.ui.commons.LabelDesign.Bold);
        HumidityLabel5.addStyleClass("lablesubsub1-text");
        HumidityLabel6 = new sap.ui.commons.Label({
            text: "",
        });
        HumidityLabel6.setDesign(sap.ui.commons.LabelDesign.Bold);
        HumidityLabel6.addStyleClass("lablesubsub1-text");
        HumidityLabel7 = new sap.ui.commons.Label({
            text: "",
        });
        HumidityLabel7.setDesign(sap.ui.commons.LabelDesign.Bold);
        HumidityLabel7.addStyleClass("lablesubsub1-text");
        HumidityLabel8 = new sap.ui.commons.Label({
            text: "",
        });
        HumidityLabel8.setDesign(sap.ui.commons.LabelDesign.Bold);
        HumidityLabel8.addStyleClass("lablesubsub-text");
        HumidityLabel9 = new sap.ui.commons.Label({
            text: "",
        });
        HumidityLabel9.setDesign(sap.ui.commons.LabelDesign.Bold);
        HumidityLabel9.addStyleClass("lablesubsub-text");
        HumidityLabel10 = new sap.ui.commons.Label({
            text: "",
        });
        HumidityLabel10.setDesign(sap.ui.commons.LabelDesign.Bold);
        HumidityLabel10.addStyleClass("lablesubsub1-text");
        HumidityLabel11 = new sap.ui.commons.Label({
            text: "",
        });
        HumidityLabel11.setDesign(sap.ui.commons.LabelDesign.Bold);
        HumidityLabel11.addStyleClass("lablesubsub1-text");
        var PulseTable = new sap.ui.table.DataTable({
            title: "Last Data History [FINAL COUNT LOCATION]",
            visibleRowCount: 8,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: false
        });
        //  PulseTable.setVisible(false);
        PulseTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Date"
            }),
            template: new sap.ui.commons.TextField().bindProperty("value", "UtcDate"),
            sortProperty: "UtcDate",
            filterProperty: "UtcDate"
        }));
        PulseTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Time"
            }),
            template: new sap.ui.commons.TextField().bindProperty("value", "Time"),
            sortProperty: "Time",
            filterProperty: "Time"
        }));
        PulseTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Product Count"
            }),
            template: new sap.ui.commons.TextField().bindProperty("value", "Temperature"),
            sortProperty: "Temperature",
            filterProperty: "Temperature"
        }));
        var ElectricityLehrInbutton = new sap.ui.commons.Button({
            text : "Lehr In",
            enabled: true,
            styled : false,
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '205px',
            height: '85px',
            press: function() {
                Labelinner.removeAllRows();
                HumidityTablelayout.removeAllRows();
                Labelinner.createRow(" ");
                //Labelinner.createRow(HumidityLabel1," "," ");
                Labelinner.createRow(" ");
                /*Labelinner.createRow(" ",HumidityLabel9," ");
				//Labelinner.createRow(" ",HumidityLabel1," ");
				//Labelinner.createRow(" ",HumidityLabel2," ");
			//	Labelinner.createRow(" ",HumidityLabel3," ");
				//Labelinner.createRow(" ",HumidityLabel4," ");
			//	Labelinner.createRow(" ",HumidityLabel5," ");
				Labelinner.createRow(" ",HumidityLabel6," ");
				Labelinner.createRow(" ",HumidityLabel7," ");
				Labelinner.createRow(" ",HumidityLabel8," ");*/
                Labelinner.createRow(" ");
                Labelinner.createRow(" ");
                HumidityTablelayout.createRow(" ");
                //Labelinner.createRow(HumidityLabel2," "," ");
                Labelinner.createRow(" ");
                //Labelinner.createRow(" ");
                HumidityTablelayout.createRow(" ", HumidityTable, " ");
                HumidityTablelayout.createRow(" ");
                gethumiditydata();
                HumidityTable.setVisible(true);
            }
        }).addStyleClass("Newelectricity");
       // ElectricityLehrInbutton.setIcon("images/lherin.png");
        /*  HumidityCols = {
					"cols" : [{
                               "ColumnName" : "Date",
                               "BindingAttribute" : "Date",
                               "width" : "175px"

                            },{
								"ColumnName" : "Humidity",
								"BindingAttribute" : "Humidity",
								"width" : "175px"

							},{
								"ColumnName" : "Time",
								"BindingAttribute" : "Time",
								"width" : "175px"

							}]
				};*/
        HumidityTable = new sap.ui.table.DataTable({
            title: "Last Data History [LEHR-IN MACHINE]",
            visibleRowCount: 8,
            selectionMode: sap.ui.table.SelectionMode.Single,
            editable: false
        });
        HumidityTable.setVisible(false);
        HumidityTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Date"
            }),
            template: new sap.ui.commons.TextField().bindProperty("value", "UtcDate"),
            sortProperty: "UtcDate",
            filterProperty: "UtcDate"
        }));
        HumidityTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Time"
            }),
            template: new sap.ui.commons.TextField().bindProperty("value", "Time"),
            sortProperty: "Time",
            filterProperty: "Time"
        }));
        HumidityTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Energy Consumption"
            }),
            template: new sap.ui.commons.TextField().bindProperty("value", "Temperature"),
            sortProperty: "Temperature",
            filterProperty: "Temperature"
        }));
        HumidityTable.addColumn(new sap.ui.table.Column({
            label: new sap.ui.commons.Label({
                text: "Total Energy Consumption(Kwh)"
            }),
            template: new sap.ui.commons.TextField().bindProperty("value", "SumTemp"),
            sortProperty: "SumTemp",
            filterProperty: "SumTemp"
        }));
        HumidityTableModel = new sap.ui.model.json.JSONModel();
        var humidityCols = {
            "cols": [{
                "ColumnName": "Date",
                "BindingAttribute": "UtcDate",
                "width": "100px"
            }, {
                "ColumnName": "Time",
                "BindingAttribute": "Time",
                "width": "100px"
            }, {
                "ColumnName": "Energy",
                "BindingAttribute": "Temperature",
                "width": "100px"
            }, {
                "ColumnName": "Total Energy",
                "BindingAttribute": "SumTemp",
                "width": "100px"
            }]
        };

        function gethumiditydata() {
            var viewData = {};
            viewData.EntityName = "ElectricityData";
            viewData.OrderBy = [{
                ColumnName: "IndexValue",
                Desc: true
            }];
            viewData.Limit = 24;
            viewData.TimeZone = [{
                ColumnName: "UtcDate"
            }, {
                ColumnName: "NextUtcDate"
            }];
            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewData.schemaName = schemaPackName;
    	    viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService1.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                success: function(data) {
                    console.log("Tabledata--", data);
                    dataArray = [];
                    for (i = 0; i < data.length; i++) {
                        dataObj = {};
                        console.log("Maniteja" + new Date(data[i].UtcDate));
                        var ConvertTime = new Date(data[i].UtcDate);
                        var hours = ConvertTime.getHours();
                        var minutes = ConvertTime.getMinutes();
                        var ampm = hours >= 12 ? 'pm' : 'am';
                        hours = hours % 12;
                        hours = hours ? hours : 12; // the hour '0' should be '12'
                        minutes = minutes < 10 ? '0' + minutes : minutes;
                        var strTime = hours + ':' + minutes + ' ' + ampm;
                        console.log("Manitejaaaaaaaaaaaaaaaaaa" + strTime);
                        var Date1 = data[i].UtcDate.split(" ");
                        dataObj.UtcDate = Date1[0];
                        dataObj.Time = strTime;
                        dataObj.Temperature = data[i].Temperature;
                        dataObj.SumTemp = data[i].SumTemp;
                        dataArray.push(dataObj);
                    }
                    HumidityTableModel.setData({
                        rows: dataArray,
                        humidityCols: humidityCols
                    });
                    HumidityTable.setModel(HumidityTableModel);
                    HumidityTable.bindAggregation("columns", "/humidityCols/cols", function(sId, oContext) {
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
                    HumidityTable.bindRows("/rows");
                    /*HumidityTableModel.setData({
							humidityTableValues : data
						});
						HumidityTable.setModel(HumidityTableModel);
						HumidityTable.bindRows("/humidityTableValues");*/
                    HumidityLabel1.setText("0" + " " + "Kwh");
                    //HumidityLabel1.setText("Summary: ");
                    HumidityLabel11.setText("0" + " " + "Kwh");
                    HumidityLabel10.setText("0" + " " + "Kwh");
                    //HumidityLabel2.setText("Last Data History:");
                    HumidityLabel3.setText("0" + " " + "Kwh");
                    HumidityLabel4.setText("0" + " " + "Kwh");
                    HumidityLabel5.setText("0" + " " + "Kwh");
                    HumidityLabel6.setText("0" + " " + "Kwh");
                    HumidityLabel7.setText(data[0].SumTemp + " " + "Kwh");
                    /*
						var total=0;
						
						for(var i=0;i<data.length;i++){
							var data1=data[i].Temperature.split(' ');
							//alert(data1);
							total=total+parseFloat(data1[0]);
						}
						
						total=total.toFixed(4);
						//alert("value"+total);
*/
                    HumidityLabel8.setText("Lher Total Electricity Consumption:" + "   " + data[0].SumTemp + " " + "Kwh");
                    HumidityLabel9.setText("Machine Name:" + "Lher-In");
                },
                error: function(response) {
                    console.log("Request Failed==>", response);
                    if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                    else ServerResponse.setText("Invalid Service Name");
                },
            });
        }
        var ElectricityLehrOutbutton = new sap.ui.commons.Button({
            text : "Lehr Out",
            enabled: true,
            styled : false,
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '205px',
            height: '85px',
            press: function() {
                Labelinner.removeAllRows();
                HumidityTablelayout.removeAllRows();
                subsubbuttonlayoutinner.removeAllRows();
            }
        }).addStyleClass("Newelectricity");
       // ElectricityLehrOutbutton.setIcon("images/Lehr Out.png");
        var ElectricitySorterOutbutton = new sap.ui.commons.Button({
            text : "Sorter Out",
            enabled: true,
            styled : false,
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '205px',
            height: '85px',
            press: function() {
                Labelinner.removeAllRows();
                HumidityTablelayout.removeAllRows();
                subsubbuttonlayoutinner.removeAllRows();
            }
        }).addStyleClass("Newelectricity");
        //ElectricitySorterOutbutton.setIcon("images/Sorted Out.png");
        var ElectricityIRISinspectionbutton = new sap.ui.commons.Button({
            text : "IRIS-Inspection M/C",
            enabled: true,
            styled : false,
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '205px',
            height: '85px',
            press: function() {
                Labelinner.removeAllRows();
                HumidityTablelayout.removeAllRows();
                subsubbuttonlayoutinner.removeAllRows();
            }
        }).addStyleClass("Newelectricity");
       // ElectricityIRISinspectionbutton.setIcon("images/IRIS-Inspection.png");
        var ElectricityHayinspectionbutton = new sap.ui.commons.Button({
            text : "Hay Inspection M/C",
            enabled: true,
            styled : false,
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '205px',
            height: '85px',
            press: function() {
                Labelinner.removeAllRows();
                HumidityTablelayout.removeAllRows();
                subsubbuttonlayoutinner.removeAllRows();
            }
        }).addStyleClass("Newelectricity");
      //  ElectricityHayinspectionbutton.setIcon("images/Hay Inspection.png");
        var ElectricityWrappingbutton = new sap.ui.commons.Button({
            text : "Shrink Wrapping Machine",
            enabled: true,
            styled : false,
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '205px',
            height: '85px',
            press: function() {
                Labelinner.removeAllRows();
                HumidityTablelayout.removeAllRows();
                subsubbuttonlayoutinner.removeAllRows();
            }
        }).addStyleClass("Newelectricity");
        //ElectricityWrappingbutton.setIcon("images/Shrink Wrapping Machine.png");
        var ElectricityFianlCountbutton = new sap.ui.commons.Button({
            text : "Final Count",
            enabled: true,
            styled : false,
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '205px',
            height: '85px',
            press: function() {
                Labelinner.removeAllRows();
                HumidityTablelayout.removeAllRows();
                subsubbuttonlayoutinner.removeAllRows();
            }
        }).addStyleClass("Newelectricity");
       // ElectricityFianlCountbutton.setIcon("images/Final Count.png");
        var gasMelterbutton = new sap.ui.commons.Button({
            text : "Melter",
            enabled: true,
            styled : false,
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '205px',
            height: '85px',
            press: function() {
                subsubTextMain.removeAllRows();
                subsubbuttonlayoutinner.removeAllRows();
                Labelinner.removeAllRows();
                HumidityTablelayout.removeAllRows();
            }
        }).addStyleClass("Newgas");
       // gasMelterbutton.setIcon("images/gasMelter.png");
        var gasLehrbutton = new sap.ui.commons.Button({
            text : "Lehr",
            enabled: true,
            styled : false,
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '205px',
            height: '85px',
            press: function() {
                subsubTextMain.removeAllRows();
                Labelinner.removeAllRows();
                HumidityTablelayout.removeAllRows();
                subsubbuttonlayoutinner.removeAllRows();
                subsubTextMain.createRow(" ");
                subsubTextMain.createRow(" ", GaslhersubTextView, " ");
                subsubbuttonlayoutinner.createRow(" ");
                subsubbuttonlayoutinner.createRow(Dummybutton9,gasB4button," ",gasB5button," ", gasB6button," ", gasMouldheatersbutton," ");
                subsubbuttonlayoutinner.createRow(" ");
            }
        }).addStyleClass("Newgas");
       // gasLehrbutton.setIcon("images/gasLehr.png");
        var gasDistributerbutton = new sap.ui.commons.Button({
            text : "Distributer",
            enabled: true,
            styled : false,
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '205px',
            height: '85px',
            press: function() {
                Labelinner.removeAllRows();
                HumidityTablelayout.removeAllRows();
                subsubTextMain.removeAllRows();
                subsubbuttonlayoutinner.removeAllRows();
            }
        }).addStyleClass("Newgas");
       // gasDistributerbutton.setIcon("images/gasDistributer.png");
        var gasForhearthbutton = new sap.ui.commons.Button({
            text : "Forhearth",
            enabled: true,
            styled : false,
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '205px',
            height: '85px',
            press: function() {
                subsubTextMain.removeAllRows();
                Labelinner.removeAllRows();
                HumidityTablelayout.removeAllRows();
                subsubbuttonlayoutinner.removeAllRows();
                subsubTextMain.createRow(" ");
                subsubTextMain.createRow(" ", GasforsubTextView, " ");
                subsubbuttonlayoutinner.createRow(" ");
                subsubbuttonlayoutinner.createRow(Dummybutton10,gasB4Abutton," ",gasB4Bbutton," ",gasB52button," ",gasB62button," ");
                subsubbuttonlayoutinner.createRow(" ");
            }
        }).addStyleClass("Newgas");
       // gasForhearthbutton.setIcon("images/gasForhearth.png");
        var gasB4button = new sap.ui.commons.Button({
            text : "B4",
            enabled: true,
            styled : false,
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '185px',
            height: '75px',
            press: function() {}
        }).addStyleClass("Newgas");
       // gasB4button.setIcon("images/gasB4.png");
        var gasB5button = new sap.ui.commons.Button({
            text : "B5",
            enabled: true,
            styled : false,
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '185px',
            height: '75px',
            press: function() {}
        }).addStyleClass("Newgas");
       // gasB5button.setIcon("images/gasB5.png");
        var gasB6button = new sap.ui.commons.Button({
            text : "B6",
            enabled: true,
            styled : false,
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '185px',
            height: '75px',
            press: function() {}
        }).addStyleClass("Newgas");
        //gasB6button.setIcon("images/gasb6.png");
        var gasMouldheatersbutton = new sap.ui.commons.Button({
            text : "Mould Heaters/machines",
            enabled: true,
            styled : false,
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '185px',
            height: '75px',
            press: function() {}
        }).addStyleClass("Newgas");
        //gasMouldheatersbutton.setIcon("images/gasMould Heaters.png");
        var gasB4Abutton = new sap.ui.commons.Button({
            text : "B4A",
            enabled: true,
            styled : false,
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '185px',
            height: '75px',
            press: function() {}
        }).addStyleClass("Newgas");
        //gasB4Abutton.setIcon("images/gasB4A.png");
        var gasB4Bbutton = new sap.ui.commons.Button({
            text : "B4B",
            enabled: true,
            styled : false,
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '185px',
            height: '75px',
            press: function() {}
        }).addStyleClass("Newgas");
       // gasB4Bbutton.setIcon("images/gasB4B.png");
        var gasB52button = new sap.ui.commons.Button({
            text : "B5",
            enabled: true,
            styled : false,
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '185px',
            height: '75px',
            press: function() {}
        }).addStyleClass("Newgas");
        //gasB52button.setIcon("images/gasB52.png");
        var gasB62button = new sap.ui.commons.Button({
            text : "B6",
            enabled: true,
            styled : false,
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '185px',
            height: '75px',
            press: function() {}
        }).addStyleClass("Newgas");
        //gasB62button.setIcon("images/gasb62.png");
        var oilMelterbutton = new sap.ui.commons.Button({
            text : "Melter",
            enabled: true,
            styled : false,
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '195px',
            height: '85px',
            press: function() {
                Labelinner.removeAllRows();
                HumidityTablelayout.removeAllRows();
            }
        }).addStyleClass("Newoil");
       // oilMelterbutton.setIcon("images/oilMelter.png");
        PulseLabel1 = new sap.ui.commons.Label({
            text: "",
        });
        PulseLabel1.setDesign(sap.ui.commons.LabelDesign.Bold);
        PulseLabel1.addStyleClass("lable1sub-text");
        PulseLabel2 = new sap.ui.commons.Label({
            text: "",
        });
        PulseLabel2.setDesign(sap.ui.commons.LabelDesign.Bold);
        PulseLabel2.addStyleClass("lablesubsub1-text");
        PulseLabel3 = new sap.ui.commons.Label({
            text: "",
        });
        PulseLabel3.setDesign(sap.ui.commons.LabelDesign.Bold);
        PulseLabel3.addStyleClass("lable1sub-text");
        PulseLabel4 = new sap.ui.commons.Label({
            text: "",
        });
        PulseLabel4.setDesign(sap.ui.commons.LabelDesign.Bold);
        PulseLabel4.addStyleClass("lablesub-text");
        PulseLabel5 = new sap.ui.commons.Label({
            text: "",
        });
        PulseLabel5.setDesign(sap.ui.commons.LabelDesign.Bold);
        PulseLabel5.addStyleClass("lablesub-text");
        PulseLabel6 = new sap.ui.commons.Label({
            text: "",
        });
        PulseLabel6.setDesign(sap.ui.commons.LabelDesign.Bold);
        PulseLabel6.addStyleClass("lablesubsub1-text");
        PulseLabel7 = new sap.ui.commons.Label({
            text: "",
        });
        PulseLabel7.setDesign(sap.ui.commons.LabelDesign.Bold);
        PulseLabel7.addStyleClass("lablesubsub1-text");
        var PulseSensor1button = new sap.ui.commons.Button({
            text : "Final Count",
            enabled: true,
            styled : false,
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '205px',
            height: '94px',
            press: function() {
                Labelinner.removeAllRows();
                HumidityTablelayout.removeAllRows();
                subLabelinnercount.removeAllRows();
                Labelinner.createRow(" ");
                Labelinner.createRow(" ");
                Labelinner.createRow(" ");
                Labelinner.createRow(Dummybutton11,Resetbutton, " ", " ", " ", " ", " ", " ", " ");
                Labelinner.createRow(" ");
                /*Labelinner.createRow(" ");
				Labelinner.createRow(PulseLabel1," "," ");
				Labelinner.createRow(" ");
				
				Labelinner.createRow(" ",PulseLabel2," ");
				//Labelinner.createRow(" ",HumidityLabel1," ");
				//Labelinner.createRow(" ",HumidityLabel2," ");
			//	Labelinner.createRow(" ",HumidityLabel3," ");
				//Labelinner.createRow(" ",HumidityLabel4," ");
			//	Labelinner.createRow(" ",HumidityLabel5," ");
				Labelinner.createRow(" ",PulseLabel6," ");*/
                subLabelinnercount.createRow(" ", PulseLabel7, " ", PulseLabel6, " ", PulseLabel2, " ");
                //Labelinner.createRow(" ",HumidityLabel8," ");
                Labelinner.createRow(" ");
                Labelinner.createRow(" ");
                HumidityTablelayout.createRow(" ");
                //Labelinner.createRow(PulseLabel3," "," ");
                //Labelinner.createRow(" ");
                //Labelinner.createRow(" ");
                HumidityTablelayout.createRow(" ", PulseTable, " ");
                HumidityTablelayout.createRow(" ");
                getpulsedata();
                PulseTable.setVisible(true);
            }
        }).addStyleClass("NewProduct");
        //PulseSensor1button.setIcon("images/mfinal.png");
        ////***************************
        var PulseCols = {
            "cols": [{
                "ColumnName": "Date",
                "BindingAttribute": "UtcDate",
                "width": "100px"
            }, {
                "ColumnName": "Time",
                "BindingAttribute": "Time",
                "width": "100px"
            }, {
                "ColumnName": "Product Count",
                "BindingAttribute": "Temperature",
                "width": "100px"
            }]
        };
        /////****************************************
        PulseTableModel = new sap.ui.model.json.JSONModel();

        function getpulsedata() {
            var viewData = {};
            viewData.EntityName = "PulseCounterData";
            viewData.OrderBy = [{
                ColumnName: "IndexValue",
                Desc: true
            }];
            viewData.Limit = 24;
            viewData.TimeZone = [{
                ColumnName: "UtcDate"
            }, {
                ColumnName: "NextUtcDate"
            }];
            viewData.Zone = ACTIVE_CONFIGURATION_OBJ.TimeZone;
            viewData.schemaName = schemaPackName;
    	    viewData.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/designer/SelectByQueryService1.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData),
                dataType: "json",
                success: function(data) {
                    if (data.length > 0) {
                        dataArray = [];
                        for (i = 0; i < data.length; i++) {
                            dataObj = {};
                            console.log("Maniteja" + new Date(data[i].UtcDate));
                            var ConvertTime = new Date(data[i].UtcDate);
                            var hours = ConvertTime.getHours();
                            var minutes = ConvertTime.getMinutes();
                            var ampm = hours >= 12 ? 'pm' : 'am';
                            hours = hours % 12;
                            hours = hours ? hours : 12; // the hour '0' should be '12'
                            minutes = minutes < 10 ? '0' + minutes : minutes;
                            var strTime1 = hours + ':' + minutes + ' ' + ampm;
                            console.log("Manitejaaaaaaaaaaaaaaaaaa" + strTime1);
                            var Date1 = data[i].UtcDate.split(" ");
                            dataObj.UtcDate = Date1[0];
                            dataObj.Time = strTime1;
                            dataObj.Temperature = data[i].Temperature;
                            dataArray.push(dataObj);
                        }
                        PulseTableModel.setData({
                            rows: dataArray,
                            PulseCols: PulseCols
                        });
                        PulseTable.setModel(PulseTableModel);
                        PulseTable.bindAggregation("columns", "/PulseCols/cols", function(sId, oContext) {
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
                        PulseTable.bindRows("/rows");
                        /*PulseTableModel.setData({pulseTableValues : data});
					PulseTable.setModel(PulseTableModel);
					PulseTable.bindRows("/pulseTableValues");*/
                        //PulseLabel1.setText("Summary : ");
                        PulseLabel2.setText("0");
                        PulseLabel6.setText("0");
                        PulseLabel7.setText(data[0].Temperature);
                        //PulseLabel3.setText("Last Data History: ");
                    } else {
                        //PulseTableModel.setData({pulseTableValues : data});
                        PulseTable.setModel(PulseTableModel);
                        PulseTable.bindRows("/pulseTableValues");
                        //PulseLabel1.setText("Summary : ");
                        PulseLabel2.setText("0");
                        PulseLabel6.setText("0");
                        PulseLabel7.setText("0");
                        //PulseLabel3.setText("Last Data History: ");
                    }
                },
            });
        }
        var PulseSensor2button = new sap.ui.commons.Button({
            text : "Lher out",
            enabled: true,
            styled : false,
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '205px',
            height: '94px',
            press: function() {
                Labelinner.removeAllRows();
                HumidityTablelayout.removeAllRows();
            }
        }).addStyleClass("NewProduct");
       // PulseSensor2button.setIcon("images/mlherout.png");
        var PulseSensor3button = new sap.ui.commons.Button({
            text : "Sorter Out",
            enabled: true,
            styled : false,
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '205px',
            height: '94px',
            press: function() {
                Labelinner.removeAllRows();
                HumidityTablelayout.removeAllRows();
            }
        }).addStyleClass("NewProduct");
        //PulseSensor3button.setIcon("images/msorter.png");
        var AirB4AHPbutton = new sap.ui.commons.Button({
            text : "HP-B4A",
            enabled: true,
            styled : false,
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '205px',
            height: '85px',
            press: function() {
                Labelinner.removeAllRows();
                HumidityTablelayout.removeAllRows();
            }
        }).addStyleClass("Newair");
        //AirB4AHPbutton.setIcon("images/airHP-B4A.png");
        var AirB4ALPbutton = new sap.ui.commons.Button({
            text : "LP-B4A",
            enabled: true,
            styled : false,
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '205px',
            height: '85px',
            press: function() {
                Labelinner.removeAllRows();
                HumidityTablelayout.removeAllRows();
            }
        }).addStyleClass("Newair");
       // AirB4ALPbutton.setIcon("images/airLP-B4A.png");
        var AirB4BHPbutton = new sap.ui.commons.Button({
            text : "HP-B4B",
            enabled: true,
            styled : false,
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '205px',
            height: '85px',
            press: function() {
                Labelinner.removeAllRows();
                HumidityTablelayout.removeAllRows();
            }
        }).addStyleClass("Newair");
        //AirB4BHPbutton.setIcon("images/airHP-B4B.png");
        var AirB4BLPbutton = new sap.ui.commons.Button({
            text : "LP-B4B",
            enabled: true,
            styled : false,
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '205px',
            height: '85px',
            press: function() {
                Labelinner.removeAllRows();
                HumidityTablelayout.removeAllRows();
            }
        }).addStyleClass("Newair");
        //AirB4BLPbutton.setIcon("images/airLP-B4B.png");
        var AirB5HPbutton = new sap.ui.commons.Button({
            text : "HP-B5",
            enabled: true,
            styled : false,
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '205px',
            height: '85px',
            press: function() {
                Labelinner.removeAllRows();
                HumidityTablelayout.removeAllRows();
            }
        }).addStyleClass("Newair");
        //AirB5HPbutton.setIcon("images/airHP-B5.png");
        var AirB5LPbutton = new sap.ui.commons.Button({
            text : "LP-B5",
            enabled: true,
            styled : false,
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '205px',
            height: '85px',
            press: function() {
                Labelinner.removeAllRows();
                HumidityTablelayout.removeAllRows();
            }
        }).addStyleClass("Newair");
       // AirB5LPbutton.setIcon("images/airLP-B5.png");
        var AirB6HPbutton = new sap.ui.commons.Button({
            text : "HP-B6",
            enabled: true,
            styled : false,
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '205px',
            height: '85px',
            press: function() {
                Labelinner.removeAllRows();
                HumidityTablelayout.removeAllRows();
            }
        }).addStyleClass("Newair");
       // AirB6HPbutton.setIcon("images/airHP-B6.png");
        var AirB6LPbutton = new sap.ui.commons.Button({
            text : "LP-B6",
            enabled: true,
            styled : false,
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '205px',
            height: '85px',
            press: function() {
                Labelinner.removeAllRows();
                HumidityTablelayout.removeAllRows();
            }
        }).addStyleClass("Newair");
        //AirB6LPbutton.setIcon("images/airLP-B6.png");
        var Powerbutton = new sap.ui.commons.Button({
            text : "Electricity",
           // enabled: true,
            styled : false,
           // style: sap.ui.commons.ButtonStyle.Accept,
            width: '200px',
            height: '98px',
            press: function() {
                TotalEnergy();
                TotalCount();
                subbuttonlayoutinner.removeAllRows();
                subsubTextMain.removeAllRows();
                subLabelinnercount.removeAllRows();
                subLabelinnercount1.removeAllRows();
                subbuttonlayoutinner2.removeAllRows();
                subLabelinnercount2.removeAllRows();
                subTextMain.removeAllRows();
                subsubbuttonlayoutinner.removeAllRows();
                Labelinner.removeAllRows();
                HumidityTablelayout.removeAllRows();
                subTextMain.createRow(" ");
                subTextMain.createRow(" ", subTextView, " ");
                subbuttonlayoutinner.createRow(" ");
                subbuttonlayoutinner.createRow(Dummybutton2,ElectricityLehrInbutton," ",ElectricityLehrOutbutton," ",ElectricitySorterOutbutton," ",ElectricityIRISinspectionbutton," ");
                //subbuttonlayoutinner.createRow(" ");
                subLabelinnercount1.createRow(" ", HumidityLabel7, " ", HumidityLabel3, " ", HumidityLabel4, " ", HumidityLabel5);
                subbuttonlayoutinner2.createRow(" ");
                //subbuttonlayoutinner2.createRow(" ");
                subbuttonlayoutinner2.createRow(Dummybutton3,ElectricityHayinspectionbutton," ",ElectricityWrappingbutton," ",ElectricityFianlCountbutton," ");
                subbuttonlayoutinner2.createRow(" ");
                subLabelinnercount2.createRow(" ", HumidityLabel6, " ", HumidityLabel11, " ", HumidityLabel10, " ", " ");
                subbuttonlayoutinner.createRow(" ");
            }
        }).addStyleClass("button1");
      //  Powerbutton.setIcon("images/elenew.png");
        var Gasbutton = new sap.ui.commons.Button({
            text : "Gas",
            enabled: true,
            styled : false,
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '200px',
            height: '98px',
            press: function() {
                subbuttonlayoutinner.removeAllRows();
                subTextMain.removeAllRows();
                subsubTextMain.removeAllRows();
                subLabelinnercount.removeAllRows();
                subLabelinnercount1.removeAllRows();
                subbuttonlayoutinner2.removeAllRows();
                subLabelinnercount2.removeAllRows();
                subsubbuttonlayoutinner.removeAllRows();
                Labelinner.removeAllRows();
                subTextMain.createRow(" ");
                subTextMain.createRow(" ", GasTextView, " ");
                HumidityTablelayout.removeAllRows();
                subbuttonlayoutinner.createRow(" ");
                subbuttonlayoutinner.createRow(Dummybutton4,gasMelterbutton," ",gasLehrbutton," ",gasDistributerbutton," ",gasForhearthbutton," ");
                subbuttonlayoutinner.createRow(" ");
            }
        }).addStyleClass("button3");
       // Gasbutton.setIcon("images/mgas.png");
        var Oilbutton = new sap.ui.commons.Button({
            text : "Oil",
            enabled: true,
            styled : false,
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '200px',
            height: '98px',
            press: function() {
                subbuttonlayoutinner.removeAllRows();
                subTextMain.removeAllRows();
                subsubTextMain.removeAllRows();
                subLabelinnercount.removeAllRows();
                subLabelinnercount1.removeAllRows();
                subbuttonlayoutinner2.removeAllRows();
                subLabelinnercount2.removeAllRows();
                subsubbuttonlayoutinner.removeAllRows();
                Labelinner.removeAllRows();
                subTextMain.createRow(" ");
                subTextMain.createRow(" ", oilheadTextView, " ");
                HumidityTablelayout.removeAllRows();
                subbuttonlayoutinner.createRow(" ");
                subbuttonlayoutinner.createRow(Dummybutton5,oilMelterbutton," "," "," "," "," "," "," ");
                subbuttonlayoutinner.createRow(" ");
            }
        }).addStyleClass("button5");
       // Oilbutton.setIcon("images/moil.png");
        var Airbutton = new sap.ui.commons.Button({
            text : "Compressed Air",
            enabled: true,
            styled : false,
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '200px',
            height: '98px',
            press: function() {
                subbuttonlayoutinner.removeAllRows();
                subsubTextMain.removeAllRows();
                subTextMain.removeAllRows();
                subLabelinnercount.removeAllRows();
                subLabelinnercount1.removeAllRows();
                subbuttonlayoutinner2.removeAllRows();
                subLabelinnercount2.removeAllRows();
                subsubbuttonlayoutinner.removeAllRows();
                Labelinner.removeAllRows();
                HumidityTablelayout.removeAllRows();
                subTextMain.createRow(" ");
                subTextMain.createRow(" ", AirheadTextView, " ");
                subbuttonlayoutinner.createRow(" ");
                subbuttonlayoutinner.createRow(Dummybutton6,AirB4AHPbutton," ",AirB4ALPbutton," ",AirB4BHPbutton," ",AirB4BLPbutton," ");
                
                subbuttonlayoutinner.createRow(" ");
                subbuttonlayoutinner.createRow(Dummybutton7,AirB5HPbutton," ", AirB5LPbutton," ", AirB6HPbutton," ", AirB6LPbutton," ");
                subbuttonlayoutinner.createRow(" ");
            }
        }).addStyleClass("button4");
        //Airbutton.setIcon("images/mair.png");
        ///**************************************
        var Sensorbutton = new sap.ui.commons.Button({
            text : "Product Count",
            enabled: true,
            styled : false,
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '200px',
            height: '98px',
            press: function() {
                //TotalEnergy();
                //TotalCount();
                subbuttonlayoutinner.removeAllRows();
                subTextMain.removeAllRows();
                subsubTextMain.removeAllRows();
                subLabelinnercount.removeAllRows();
                subLabelinnercount1.removeAllRows();
                subbuttonlayoutinner2.removeAllRows();
                subLabelinnercount2.removeAllRows();
                subsubbuttonlayoutinner.removeAllRows();
                Labelinner.removeAllRows();
                subTextMain.createRow(" ");
                subTextMain.createRow(" ", sensorheadTextView, " ");
                HumidityTablelayout.removeAllRows();
                subbuttonlayoutinner.createRow(" ");
                subbuttonlayoutinner.createRow(Dummybutton8,PulseSensor1button," ",PulseSensor2button," ",PulseSensor3button," "," "," ");
                subbuttonlayoutinner.createRow(" ");
            }
        }).addStyleClass("button2");
      //  Sensorbutton.setIcon("images/productionbutton.png");
        
        
        var Dummybutton1 = new sap.ui.commons.Button({
             width: '5px',
             height: '115px',
             styled : false,
         }).addStyleClass("butonWhit");
        
        var Dummybutton2 = new sap.ui.commons.Button({
            width: '5px',
            height: '115px',
            styled : false,
        }).addStyleClass("butonWhit");
        
        var Dummybutton3 = new sap.ui.commons.Button({
            width: '5px',
            height: '115px',
            styled : false,
        }).addStyleClass("butonWhit");
        
        var Dummybutton4 = new sap.ui.commons.Button({
            width: '5px',
            height: '115px',
            styled : false,
        }).addStyleClass("butonWhit");
        
        var Dummybutton5 = new sap.ui.commons.Button({
            width: '5px',
            height: '115px',
            styled : false,
        }).addStyleClass("butonWhit");
        
        var Dummybutton6 = new sap.ui.commons.Button({
            width: '5px',
            height: '115px',
            styled : false,
        }).addStyleClass("butonWhit");
        
        var Dummybutton7 = new sap.ui.commons.Button({
            width: '5px',
            height: '115px',
            styled : false,
        }).addStyleClass("butonWhit");
        
        var Dummybutton8 = new sap.ui.commons.Button({
            width: '5px',
            height: '115px',
            styled : false,
        }).addStyleClass("butonWhit");
        
        var Dummybutton9 = new sap.ui.commons.Button({
            width: '5px',
            height: '115px',
            styled : false,
        }).addStyleClass("butonWhit");
        
        var Dummybutton10= new sap.ui.commons.Button({
            width: '5px',
            height: '115px',
            styled : false,
        }).addStyleClass("butonWhit");
        
        var Dummybutton11= new sap.ui.commons.Button({
            width: '5px',
            height: '65px',
            styled : false,
        }).addStyleClass("butonWhit");
        
        
        var Resetbutton = new sap.ui.commons.Button({
            text : "Reset",
            enabled: true,
            styled : false,
            style: sap.ui.commons.ButtonStyle.Accept,
            width: '75px',
            height: '30px',
            press: function() {
                Reset();
                /*subbuttonlayoutinner.removeAllRows();
				subTextMain.removeAllRows();
				subsubTextMain.removeAllRows();
				subsubbuttonlayoutinner.removeAllRows();
				Labelinner.removeAllRows();
				subTextMain.createRow(" ");
				subTextMain.createRow(" ",sensorheadTextView," ");
				HumidityTablelayout.removeAllRows();
				subbuttonlayoutinner.createRow(" ");
				subbuttonlayoutinner.createRow(PulseSensor1button,PulseSensor2button,PulseSensor3button," ");
				subbuttonlayoutinner.createRow(" ");*/
            }
        }).addStyleClass("bottlereport");
       // Resetbutton.setIcon("images/Resetbutton.png");

        function Reset() {
                var viewData1 = {};
                viewData1.schemaName = schemaPackName;
                viewData1.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/"+schemaPackName+"/xsds/shopfloor/pulsesensor.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(viewData1),
                    dataType: "json",
                    success: function(data) {
                        SensorLabel.setText("Total Production Count: " + "   " + data[0].Temperature);
                        var emailBody = "Dear Sir," + '%0A';
                        emailBody = emailBody + '%0A' + "Bottle count Reset done Successfully At Final Count Location" + '%0A';
                        emailBody = emailBody + '%0A' + "The Total Bottle count at Final Count Location:" + data[0].Temperature + '%0A';
                        emailBody = emailBody + '%0A' + '%0A' + "Thanks,";
                        emailBody = emailBody + '%0A' + "Atachi Software Systems";
                        var emailsubject = "Bottle Count Report";
                        //	var emailtoAddressList = "maniteja@atachisystems.com,Poorav.Sheth@piramal.com,pramendra.singh@piramal.com,Dharmendra.Raninga2@piramal.com";
                        var emailtoAddressList = "maniteja@atachisystems.com";
                        console.log('<><><><><>' + emailBody + "<::>" + emailsubject + "<::>" + emailtoAddressList);
                        sendEmailNotification(emailBody, emailsubject, emailtoAddressList);
                    },
                });
                deleteJSONData = {};
                deleteJSONData.schemaName = schemaPackName;
                deleteJSONData.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/"+schemaPackName+"/xsds/shopfloor/Reset.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(deleteJSONData),
                    dataType: "json",
                    success: function(response) {
                        ServerResponse.setText(response);
                        SensorLabel.setText("0");
                        PulseLabel7.setText("0");
                        getpulsedata();
                    },
                    error: function(response) {
                        console.log("Request Failed==>", response);
                        if (response.responseText.indexOf('<html>') == -1) ServerResponse.setText(JSON.stringify(response.responseText));
                        else ServerResponse.setText("Invalid Service Name");
                    },
                });
            }
            //Sensorbutton.setIcon("images/buttonsen.png");
            //**************************************
        TextMain.createRow(" ");
        TextMain.createRow(imageCell1, MainTextView, imageCell);
        TextMain.createRow(" ");
        buttonlayoutinner.createRow(Dummybutton1, Powerbutton, " ", Sensorbutton, " ", Gasbutton, " ", Airbutton, " ", Oilbutton, " ");
        energylayoutinner.createRow(" ");
        energylayoutinner.createRow(" ", EnergyLabel, " ", SensorLabel, " ", GasLabel, " ", AirLabel, " ", OilLabel, " ");
        energylayoutinner.createRow(" ");
        /*	buttonlayoutinner.createRow(" ");
		energylayoutinner.createRow(" ",EnergyLabel," ",GasLabel," ");
		energylayoutinner.createRow(" ");
		energylayoutinner.createRow(" ",SensorLabel," ",AirLabel," ");
		energylayoutinner.createRow(" ");
		energylayoutinner.createRow(" ",OilLabel," "," "," ");
		energylayoutinner.createRow(" ");*/
        /*buttonlayoutinner.createRow(" ");
		buttonlayoutinner.createRow(EnergyLabel,GasLabel,OilLabel,AirLabel);
		buttonlayoutinner.createRow(" ");*/
        ///////*****************************
        //********************************************
        function sendEmailNotification(body, subject, toAddressList) {
                var aUrl1 = 'https://servicesb58cb6644.us1.hana.ondemand.com/NGIMES/sendemail?';
                aUrl1 = aUrl1 + "flag=" + "post";
                aUrl1 = aUrl1 + "&body=" + body;
                aUrl1 = aUrl1 + "&subject=" + subject;
                aUrl1 = aUrl1 + "&toAddresList=" + toAddressList;
                aUrl1 = aUrl1 + "&fromAddress=" + "ngimes@atachisystems.com";
                console.log("passing params as data::" + aUrl1);
                $.ajax({
                    url: aUrl1,
                    method: 'POST',
                    success: function(myTxt) {
                        console.log('manitejaaaa' + myTxt);
                    },
                    error: function(jqXHR, textStatus, errorThrown) {
                        if (jqXHR.responseText == undefined) {
                            console.log('undefined value from server');
                        } else {
                            console.log(jqXHR.responseText);
                        }
                    }
                });
            }
            //////
            //*****************************************
        function TotalEnergy() {
            var viewData1 = {};
            viewData1.schemaName = schemaPackName;
            viewData1.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/shopfloor/energysensor.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData1),
                dataType: "json",
                success: function(data) {
                    /*
						var totalenergy=0;
						
						for(var i=0;i<data.length;i++){
							var data1=data[i].Temperature.split(' ');
							totalenergy=totalenergy+parseFloat(data1[0]);
						}
						
						totalenergy=totalenergy.toFixed(4);
						*/
                    EnergyLabel.setText(data[0].SumTemp + " " + "Kwh");
                },
            });
        }

        function TotalCount() {
            var viewData1 = {};
            viewData1.schemaName = schemaPackName;
            viewData1.cdsName = cdsName;
            $.ajax({
                type: "POST",
                url: "/"+schemaPackName+"/xsds/shopfloor/pulsesensor.xsjs",
                contentType: "application/json",
                data: JSON.stringify(viewData1),
                dataType: "json",
                success: function(data) {
                    if (data.length > 0) {
                        //alert("1"+data.lenght);
                        SensorLabel.setText(data[0].Temperature + " ");
                    } else {
                        //alert("2"+data.lenght);
                        SensorLabel.setText("0" + " ");
                    }
                }
            });
        }

        function EnergyEmail() {
                var viewData1 = {};
                viewData1.schemaName = schemaPackName;
                viewData1.cdsName = cdsName;
                $.ajax({
                    type: "POST",
                    url: "/"+schemaPackName+"/xsds/shopfloor/energysensor.xsjs",
                    contentType: "application/json",
                    data: JSON.stringify(viewData1),
                    dataType: "json",
                    success: function(data) {
                        if (data[0].SumTemp > 14.0) {
                            var emailBody = "Dear Sir," + '%0A';
                            emailBody = emailBody + '%0A' + "The Total Electricity consumtion of the Period:" + data[0].SumTemp + "Kwh" + '%0A';
                            emailBody = emailBody + '%0A' + "Lher Machine Electricity consumtion of the Period:" + data[0].SumTemp + "Kwh";
                            emailBody = emailBody + '%0A' + '%0A' + "Thanks,";
                            emailBody = emailBody + '%0A' + "Atachi Software Systems";
                            var emailsubject = "Energy Consumption Report";
                            //	var emailtoAddressList = "maniteja@atachisystems.com,Poorav.Sheth@piramal.com,pramendra.singh@piramal.com,Dharmendra.Raninga2@piramal.com";
                            var emailtoAddressList = "maniteja@atachisystems.com";
                            console.log('<><><><><>' + emailBody + "<::>" + emailsubject + "<::>" + emailtoAddressList);
                            sendEmailNotification(emailBody, emailsubject, emailtoAddressList);
                        }
                    },
                });
            }
            //********************************************
        var innerLayoutcell = new sap.ui.commons.layout.MatrixLayoutCell();
        innerLayoutcell.setColSpan(5);
        var mainconsumptionPanel = new sap.ui.commons.Panel();
        mainconsumptionPanel.setTitle(new sap.ui.core.Title({
            text: " ",
            width: "100%",
            height: '300%'
        }));
        // mainconsumptionPanel.setHeight("250px");
        mainconsumptionPanel.addContent(TextMain);
        mainconsumptionPanel.addContent(buttonlayoutinner);
        mainconsumptionPanel.addContent(energylayoutinner);
        var subconsumptionPanel = new sap.ui.commons.Panel();
        subconsumptionPanel.setTitle(new sap.ui.core.Title({
            text: " ",
            width: "100%",
            height: '250%'
        }));
        subconsumptionPanel.addContent(subTextMain);
        subconsumptionPanel.addContent(subbuttonlayoutinner);
        subconsumptionPanel.addContent(subLabelinnercount1);
        subconsumptionPanel.addContent(subLabelinnercount);
        subconsumptionPanel.addContent(subbuttonlayoutinner2);
        subconsumptionPanel.addContent(subLabelinnercount2);
        subconsumptionPanel.addContent(Labelinner);
        subconsumptionPanel.addContent(HumidityTablelayout);
        var subsubconsumptionPanel = new sap.ui.commons.Panel();
        subsubconsumptionPanel.setTitle(new sap.ui.core.Title({
            text: " ",
            width: "100%",
            height: '250%'
        }));
        subsubconsumptionPanel.addContent(subsubTextMain);
        subsubconsumptionPanel.addContent(subsubbuttonlayoutinner);
        // subsubconsumptionPanel.addContent(PulseTablelayout);
        innerLayoutcell.addContent(mainconsumptionPanel);
        innerLayoutcell.addContent(subconsumptionPanel);
        innerLayoutcell.addContent(subsubconsumptionPanel);
        layout.createRow(innerLayoutcell);
        return layout;
    }
});
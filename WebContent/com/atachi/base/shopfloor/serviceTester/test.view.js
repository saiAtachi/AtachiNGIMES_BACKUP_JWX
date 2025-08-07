sap.ui.jsview("com.atachi.base.core.serviceTester.test", {
	getControllerName : function() 
	{
		return "com.atachi.base.core.serviceTester.test";
	},
	  createContent: function(oController) {
		  var layoutUnit1 = new sap.ui.commons.layout.MatrixLayout({
		      layoutFixed : false,
		      width : '1200px',columns : 8,widths : ['150px', '150px', '150px', '150px', '150px','150px', '150px','150px']
		      });
		  var unitPanel1 = new sap.ui.commons.Panel().setText("Create Test Data's");    
	  
	    var deleteBom = new sap.ui.commons.Button({
	      text  : "DeleteItems",tooltip : "Delete Bom,BomItems,Parts,Order,OrederItems,Units",
	      press : deleteBom});
	    
	    var serverResponse = new sap.ui.commons.TextView({
            design: sap.ui.commons.TextViewDesign.H5});
	    
	    var array=[];
	    var orderArray=[];
	    var componentArray=[];
	    var operationArray=[];
	    array[array.length]="http://ecc10.sapaccess.com:8000/sap/opu/odata/sap/ZPROD_ORDER_SRV_01/zprodorderSet?$format=json";
	   /* array[array.length]="http://ecc10.sapaccess.com:8000/sap/opu/odata/sap/ZPROD_ORDER_SRV_01/zprodorderSet('000060003791')/Components?$format=json";
	    array[array.length]="http://ecc10.sapaccess.com:8000/sap/opu/odata/sap/ZPROD_ORDER_SRV_01/zprodorderSet('000060003791')/Operations?$format=json";
	  */
	     function deleteBom()
	     {
	    		xdr(array[0],"GET");
	     }
	     
	     function xdr1(url, method,operation) {
	     	    var req;
	     	    if(XMLHttpRequest) {
	     	        req = new XMLHttpRequest();
	     	        if('withCredentials' in req) {
	     	            req.open(method, url, true);
	     	          //  
	     	            req.onerror =  function() {
	 	    	        	alert("Error"+req);
	 	    	        };
	     	            req.onreadystatechange = function() {
	     	                if (req.readyState === 4) {
	     	                    if (req.status >= 200 && req.status < 400) {
	     	                        	console.log("hi",JSON.parse(req.responseText));
	     	                        	if(operation=="Operations")
	     	                        		{
	     	                        			operationArray[operationArray.length]=JSON.parse(req.responseText).d.results;
	     	                        			console.log("operationArray",operationArray[0]);
	     	                        		}
	     	                        	else if(operation=="Components")
	     	                        		{
	     	                        			componentArray[componentArray.length]=JSON.parse(req.responseText).d.results;
	     	                        			console.log("componentArray",componentArray[0]);
	     	                        		}
	     	                        	else if(operation=="Flag")
	     	                        		{
	     	                        			console.log("Flag",JSON.parse(req.responseText).d.Confirmed);
	     	                        		}
	     	                    } else {
	     	                    	alert("Response returned with non-OK status=");
	     	                      
	     	                    }
	     	                }
	     	            };
	     	            req.send();
	     	        }
	     	    } 
	     	}
	     
	     
	     
	        function xdr(url, method) {
     	    var req;
     	    //FireBox and Crome supported code.
     	    if(XMLHttpRequest) {
     	        req = new XMLHttpRequest();
     	        if('withCredentials' in req) {
     	            req.open(method, url, true);
     	          //  
     	            req.onerror =  function() {
 	    	        	alert("Error"+req);
 	    	        };
     	            req.onreadystatechange = function() {
     	                if (req.readyState === 4) {
     	                    if (req.status >= 200 && req.status < 400) {
     	                    	
     	                    	var a=JSON.parse(req.responseText).d.results;
     	                        /*if(array.length==orderArray.length)
     	                        {*/
     	                        	var createJSONData={};
     	                        	for(var i=0;i<a.length;i++){
     	                        		//console.log("orderNumber",a[i].OrderNumber);
     	                        		orderArray[orderArray.length]=a[i];
     	                        		var Comp_url  	=	"http://ecc10.sapaccess.com:8000/sap/opu/odata/sap/ZPROD_ORDER_SRV_01/zprodorderSet('"+a[i].OrderNumber+"')/Components?$format=json";
     	                        		xdr1(Comp_url, "GET","Components");
     	                        		var Oper_url  	=	"http://ecc10.sapaccess.com:8000/sap/opu/odata/sap/ZPROD_ORDER_SRV_01/zprodorderSet('"+a[i].OrderNumber+"')/Operations?$format=json";
     	                        		xdr1(Oper_url, "GET","Operations");
     	                        		
     	                        	}
     	                        	createJSONData.JSONEntityData   =   orderArray;
     	                        	createJSONData.JSONEntityData1  =   componentArray;
     	                        	createJSONData.JSONEntityData2  =   operationArray;
     	                        	createJSONData.schemaName = schemaPackName;
     	                        	createJSONData.cdsName = cdsName;
     	                        	console.log("created",createJSONData);
     	                        	$.ajax({
     	       						type : "POST",
     	       						url : "/"+schemaPackName+"/xsds/designer/Erp.xsjs",
     	       						contentType : "application/json",
     	       						data : JSON.stringify(createJSONData),
     	       						dataType : "json",
     	       						beforeSend : function(data) {sap.ui.core.BusyIndicator.show(0);},complete : function(data) {sap.ui.core.BusyIndicator.hide();},success : function(responsetext) 
     	       						{
     	       							console.log("created",createJSONData);
     	       							serverResponse.setText(responsetext);
     	       							for(var i=0;i<orderArray.length;i++)
     	       							{
     	       						    var flagvalue="http://ecc10.sapaccess.com:8000/sap/opu/odata/sap/ZPROD_ORDER_SRV_01/zorderconfirmSet('"+orderArray[i].OrderNumber+"')?$format=json";
     	       						    xdr1(flagvalue, "GET","Flag");
     	       							}
     	       							
     	       						},
     	       						error : function(response) 
     	       						{
     	       							console.log("Request Failed==>",response);
     	       							if (response.responseText.indexOf('<html>') == -1){
     	       								//serverResponseTV.setText(JSON.stringify(response.responseText));
     	       								console.log(JSON.stringify(response.responseText));}
     	       							else
     	       								console.log("Invalid Service Name");
     	       						},
     	                        	});
     	                        
     	                        	
     	                        /*}*/
     	                    } else {
     	                    	alert("Response returned with non-OK status=");
     	                      
     	                    }
     	                }
     	            };
     	            req.send();
     	        }
     	    } 
     	    // IE supported Code
     	    else if(XDomainRequest) {
     	        req = new XDomainRequest();
     	        req.open(method, url);
     	        req.onerror =  function() {
     	        	alert("Error"+req);
     	        };
     	        req.onload = function() {
     	        	alert("Its working="+req.responseText);
     	        };
     	        req.withCredentials = 'true';
     	        console.log("req=",req);
     	        req.send();
     	    } else {
     	    	alert("Response returned with non-OK status=");
     	    }
     	}
         
	    layoutUnit1.createRow(deleteBom,serverResponse);
	    unitPanel1.addContent(layoutUnit1);
	    return unitPanel1;
	  }});


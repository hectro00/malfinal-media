"""Collage image generator: python gen.py prompts.json outdir  -> RealVisXL Lightning on CPU (AMX bf16), 5 steps. prompts: [{name,prompt,w,h,seed,neg}]"""
import sys, json, os, gc, time, torch
from diffusers import StableDiffusionXLPipeline, DPMSolverSDEScheduler, EulerDiscreteScheduler, DPMSolverMultistepScheduler
from transformers import CLIPTextModel, CLIPTextModelWithProjection, CLIPTokenizer
torch.set_num_threads(2)
M='SG161222/RealVisXL_V5.0_Lightning'; J=json.load(open(sys.argv[1])); O=sys.argv[2]; os.makedirs(O,exist_ok=True)
J=[j for j in J if not os.path.exists(f"{O}/{j['name']}.png")]
dt=torch.bfloat16
pipe=StableDiffusionXLPipeline.from_pretrained(M,unet=None,vae=None,torch_dtype=torch.float32,variant='fp16',local_files_only=True)
emb=[]
NEG='text, watermark, logo, letters, cropped, out of frame, deformed, extra fingers, blurry, low quality'
with torch.no_grad():
    for j in J:
        e=pipe.encode_prompt(j['prompt'],device='cpu',num_images_per_prompt=1,do_classifier_free_guidance=True,negative_prompt=j.get('neg',NEG)); emb.append([x.to(dt) for x in e])
del pipe; gc.collect()
pipe=StableDiffusionXLPipeline.from_pretrained(M,text_encoder=None,text_encoder_2=None,tokenizer=None,tokenizer_2=None,torch_dtype=dt,variant='fp16',local_files_only=True,low_cpu_mem_usage=True)
pipe.vae.to(torch.float32); pipe.vae.enable_tiling()
pipe.scheduler=DPMSolverMultistepScheduler.from_config(pipe.scheduler.config,algorithm_type='sde-dpmsolver++',use_karras_sigmas=True)
pipe.set_progress_bar_config(disable=True); print('loaded',flush=True)
for j,(pe,ne,pp,np_) in zip(J,emb):
    t=time.time(); g=torch.Generator().manual_seed(j.get('seed',1))
    with torch.no_grad():
        lat=pipe(prompt_embeds=pe,negative_prompt_embeds=ne,pooled_prompt_embeds=pp,negative_pooled_prompt_embeds=np_,width=j.get('w',832),height=j.get('h',1024),num_inference_steps=j.get('steps',5),guidance_scale=j.get('cfg',1.0),generator=g,output_type='latent').images
        im=pipe.vae.decode(lat.float()/pipe.vae.config.scaling_factor,return_dict=False)[0]
    pipe.image_processor.postprocess(im,output_type='pil')[0].save(f"{O}/{j['name']}.png"); print(j['name'],round(time.time()-t),'s',flush=True)
